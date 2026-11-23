import {
  WebSocketServer,
  WebSocket,
} from 'ws';

import { CsoundManager } from './csound-manager';

export class WSServer {
  private alive = new WeakSet<WebSocket>();
  private wss: WebSocketServer;
  private heartbeat: NodeJS.Timeout;

  constructor(private csound: CsoundManager) {
    this.wss = new WebSocketServer({
      port: 3001,
      host: '127.0.0.1',
      maxPayload: 64 * 1024,
    });

    this.handleCSoundEvents();

    this.wss.on('connection', (ws) => {
      this.handleConnection(ws);
    });

    this.wss.on('error', (error) => {
      console.error('WebSocket server error:', error);
    });

    this.heartbeat = this.setupHeartbeat();
  }

  async close() {
    clearInterval(this.heartbeat);

    for (const client of this.wss.clients) {
      client.terminate();
    }

    await new Promise<void>((resolve) => {
      this.wss.close(() => resolve());
    });
  }

  ready() {
    return new Promise<void>((resolve, reject) => {
      this.wss.once('listening', resolve);
      this.wss.once('error', reject);
    });
  };

  private broadcast(message: unknown) {
    const data = JSON.stringify(message);

    for (const client of this.wss.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    }
  }

  private send(ws: WebSocket, message: unknown) {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(message));
    }
  }

  private handleConnection(ws: WebSocket) {
    console.log('New connection. NConns =', this.wss.clients.size);
    this.alive.add(ws);

    ws.on('pong', () => {
      this.alive.add(ws);
    });

    // Сразу отправляем актуальное состояние.

    this.send(ws, {
      type: 'csound.state',
      payload: {
        status: this.csound.getStatus(),
      },
    });

    ws.on('message', async (raw) => {
      await this.handleMessage(ws, raw);
    });

    ws.on('error', (error) => {
      console.error('WebSocket client error:', error);
    });
  }

  private async handleMessage(ws: WebSocket, raw: WebSocket.RawData) {
    let message: any;

    try {
      message = JSON.parse(raw.toString());
    } catch (error) {
      console.error('Error at handleMessage (parsing JSON):', error);
      this.send(ws, {
        type: 'error',
        payload: { message: 'Invalid JSON' },
      });
      return;
    }

    try {
      await this.handleCommand(ws, message);
    } catch (error) {
      console.error('Error at handleCommand:', error);
      this.send(ws, {
        type: 'error',
        payload: {
          message: error instanceof Error
            ? error.message
            : 'Unknown error',
        },
      });
    }
  }

  private async handleCommand(ws: WebSocket, message: any) {
    switch (message.type) {
      case 'csound.start': {
        await this.csound.start(message.payload);

        this.send(ws, {
          type: 'csound.start.result',
          payload: { success: true },
        });

        break;
      }

      case 'csound.stop': {
        await this.csound.stop();

        this.send(ws, {
          type: 'csound.stop.result',
          payload: { success: true },
        });

        break;
      }

      case 'ping': {
        this.send(ws, { type: 'pong' });
        break;
      }

      default:
        throw new Error('Unknown command');
    }
  }

  private setupHeartbeat() {
    // Серверный heartbeat.

    const heartbeat = setInterval(() => {
      for (const client of this.wss.clients) {
        if (!this.alive.has(client)) {
          client.terminate();
          continue;
        }

        this.alive.delete(client);
        client.ping();
      }
    }, 30000);

    heartbeat.unref();
    return heartbeat;
  }

  private handleCSoundEvents() {
    // События Csound транслируются всем клиентам.

    this.csound.on('status', (status) => {
      this.broadcast({
        type: 'csound.state',
        payload: { status },
      });
    });

    this.csound.on('log', (message) => {
      this.broadcast({
        type: 'csound.log',
        payload: { message },
      });
    });

    this.csound.on('exit', (info) => {
      this.broadcast({
        type: 'csound.exit',
        payload: info,
      });
    });

    this.csound.on('processError', (error) => {
      this.broadcast({
        type: 'csound.error',
        payload: { message: error.message },
      });
    });
  }
}

/*
export function createWebSocketServer(
  csound: CsoundManager,
) {
  const wss = new WebSocketServer({
    port: 3001,
    host: '127.0.0.1',
    maxPayload: 64 * 1024,
  });

  function send(ws: WebSocket, message: unknown) {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(message));
    }
  }

  function broadcast(message: unknown) {
    const data = JSON.stringify(message);

    for (const client of wss.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    }
  }

  // События Csound транслируются всем клиентам.

  csound.on('status', (status) => {
    broadcast({
      type: 'csound.status',
      payload: { status },
    });
  });

  csound.on('log', (message) => {
    broadcast({
      type: 'csound.log',
      payload: { message },
    });
  });

  csound.on('exit', (info) => {
    broadcast({
      type: 'csound.exit',
      payload: info,
    });
  });

  csound.on('processError', (error) => {
    broadcast({
      type: 'csound.error',
      payload: { message: error.message },
    });
  });

  // Подключение клиентов.

  const alive = new WeakSet<WebSocket>();

  wss.on('connection', (ws) => {
    alive.add(ws);

    ws.on('pong', () => {
      alive.add(ws);
    });

    // Сразу отправляем актуальное состояние.

    send(ws, {
      type: 'csound.state',
      payload: {
        status: csound.getStatus(),
      },
    });

    ws.on('message', async (raw) => {
      let message: any;

      try {
        message = JSON.parse(raw.toString());
      } catch {
        send(ws, {
          type: 'error',
          payload: { message: 'Invalid JSON' },
        });
        return;
      }

      try {
        switch (message.type) {
          case 'csound.start': {
            const project = PROJECTS[message.payload?.projectId];

            if (!project) {
              throw new Error('Unknown project');
            }

            await csound.start(project);

            send(ws, {
              type: 'csound.start.result',
              payload: { success: true },
            });

            break;
          }

          case 'csound.stop': {
            await csound.stop();

            send(ws, {
              type: 'csound.stop.result',
              payload: { success: true },
            });

            break;
          }

          case 'ping': {
            send(ws, { type: 'pong' });
            break;
          }

          default:
            throw new Error('Unknown command');
        }
      } catch (error) {
        send(ws, {
          type: 'error',
          payload: {
            message: error instanceof Error
              ? error.message
              : 'Unknown error',
          },
        });
      }
    });

    ws.on('error', (error) => {
      console.error('WebSocket client error:', error);
    });
  });

  // Серверный heartbeat.

  const heartbeat = setInterval(() => {
    for (const client of wss.clients) {
      if (!alive.has(client)) {
        client.terminate();
        continue;
      }

      alive.delete(client);
      client.ping();
    }
  }, 30000);

  heartbeat.unref();

  return {
    wss,

    async close() {
      clearInterval(heartbeat);

      for (const client of wss.clients) {
        client.terminate();
      }

      await new Promise<void>((resolve) => {
        wss.close(() => resolve());
      });
    },
  };
}
*/
