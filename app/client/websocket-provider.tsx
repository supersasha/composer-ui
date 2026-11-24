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
  const setInstruments = useComposerStore((state) => state.setInstruments);

  useEffect(() => {
    wsClient.connect();

    wsClient.on('csound.state', (payload) => {
      setCSoundStatus(payload.status);
    });

    wsClient.on('instruments.db', (payload) => {
      setInstruments(payload);
    });

    return () => {
      // Соединение здесь НЕ закрываем.
    };
  }, []);

  return children;
}
