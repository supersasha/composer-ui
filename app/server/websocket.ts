import {
  WebSocketServer,
  WebSocket,
} from 'ws';

import { CsoundManager } from './csound-manager';
import { getInstrumentsDb } from './composer/instrument-db';
import { Client as OscClient } from 'node-osc';

export class WSServer {
  private alive = new WeakSet<WebSocket>();
  private wss: WebSocketServer;
  private heartbeat: NodeJS.Timeout;

  constructor(private csound: CsoundManager, private oscClient: OscClient) {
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

    this.send(ws, {
      type: 'instruments.db',
      payload: getInstrumentsDb()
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

      case 'knob.valueChanged': {
        const { inst, name, val } = message.payload;
        await this.oscClient.send('/knob', inst, name, val);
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

