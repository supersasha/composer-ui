class WsClient {
  private ws: WebSocket | null = null;
  private listeners = new Map<string, Set<(payload: any) => void>>();

  connect() {
    if (
      this.ws?.readyState === WebSocket.OPEN ||
      this.ws?.readyState === WebSocket.CONNECTING
    ) {
      return;
    }

    this.ws = new WebSocket('ws://127.0.0.1:3001');

    this.ws.onmessage = (event) => {
      const message = JSON.parse(event.data);

      this.listeners.get(message.type)?.forEach((callback) => {
        callback(message.payload);
      });
    };

    this.ws.onclose = () => {
      setTimeout(() => this.connect(), 1000);
    };
  }

  send(type: string, payload?: unknown) {
    if (this.ws?.readyState !== WebSocket.OPEN) {
      return false;
    }

    this.ws.send(JSON.stringify({ type, payload }));
    return true;
  }

  on(type: string, callback: (payload: any) => void) {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set());
    }

    this.listeners.get(type)!.add(callback);

    return () => {
      this.listeners.get(type)?.delete(callback);
    };
  }
}

export const wsClient = new WsClient();
