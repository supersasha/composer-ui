'use client';

import { useEffect } from 'react';
import { wsClient } from './ws-client';
import { useComposerStore } from './state';
import { setInstruments } from './instruments-db';

export function WebSocketProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const setCSoundStatus = useComposerStore((state) => state.setCSoundStatus);
  const setReady = useComposerStore((state) => state.setInstrumentsReady);

  useEffect(() => {
    wsClient.connect();

    wsClient.on('csound.state', (payload) => {
      setCSoundStatus(payload.status);
    });

    wsClient.on('instruments.db', (payload) => {
      setInstruments(payload);
      setReady(true);
    });

    return () => {
      // Соединение здесь НЕ закрываем.
    };
  }, []);

  return children;
}
