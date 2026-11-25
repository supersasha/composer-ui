import { CsoundManager } from './csound-manager';
import { WSServer } from './websocket';
import { Client as OscClient } from 'node-osc';

type Runtime = {
  csound: CsoundManager;
  ws: WSServer;
  oscClient: OscClient;
  ready: Promise<void>;
  shutdownPromise?: Promise<void>;
};

const globalForRuntime = globalThis as typeof globalThis & {
  __dawRuntime?: Runtime;
};

export async function startRuntime() {
  // Защита от повторной инициализации, в том числе при HMR.

  if (globalForRuntime.__dawRuntime) {
    await globalForRuntime.__dawRuntime.ready;
    return;
  }

  const csound = new CsoundManager();
  const oscClient = new OscClient('127.0.0.1', 3002);
  const ws = new WSServer(csound, oscClient);

  const runtime: Runtime = {
    csound,
    ws,
    oscClient,
    ready: Promise.resolve(),
  };

  globalForRuntime.__dawRuntime = runtime;

  runtime.ready = ws.ready();

  try {
    await runtime.ready;
  } catch (error) {
    delete globalForRuntime.__dawRuntime;
    throw error;
  }

  console.log('WebSocket server started on port 3001');

  async function shutdown() {
    if (runtime.shutdownPromise) {
      return runtime.shutdownPromise;
    }

    runtime.shutdownPromise = (async () => {
      console.log('Shutting down runtime...');

      await csound.stop();
      await ws.close();
      await oscClient.close();

      console.log('Runtime shutdown complete');
    })();

    return runtime.shutdownPromise;
  }

  // Штатное завершение.

  process.on('SIGINT', () => {
    void shutdown().catch(console.error);
  });

  process.on('SIGTERM', () => {
    void shutdown().catch(console.error);
  });

  // Аварийная страховка.
  // В обработчике exit нельзя выполнять асинхронные операции.

  process.on('exit', () => {
    csound.forceKill();
  });
}
