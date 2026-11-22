'use client';

import { useEffect } from 'react';
import { wsClient } from './ws-client';
import { useComposerStore } from './state';

export function WebSocketProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const setCSoundStatus = useComposerStore((state) => state.setCSoundStatus);
  useEffect(() => {
    wsClient.connect();

    wsClient.on('csound.state', (payload) => {
      setCSoundStatus(payload.status);
    });

    return () => {
      // Соединение здесь НЕ закрываем.
    };
  }, []);

  return children;
}
