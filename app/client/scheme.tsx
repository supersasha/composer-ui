'use client'

import { useDroppable } from '@dnd-kit/react';
import { Instance } from './instance';
import { InstanceState, useComposerStore } from './state';
import { ConnectionsLayer } from './connections';
import { useEffect, useRef, PointerEvent } from 'react';

export function Scheme({ id, dropped }: { id: string, dropped: Record<string, InstanceState> }) {
  const ref = useRef<HTMLDivElement>(null);
  const setSchemeCoords = useComposerStore((state) => state.setSchemeCoords);
  const setPointerCoords = useComposerStore((state) => state.setPointerCoords);
  const connectionStarted = useComposerStore((state) => !!state.startedConnection);

  useEffect(() => {
    if (ref.current) {
      const observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          if (entry.target !== ref.current) {
            continue;
          }
          const rect = ref.current.getBoundingClientRect();
          setSchemeCoords(rect.x, rect.y);
        }
      });

      observer.observe(ref.current);

      return () => {
        observer.disconnect();
      };
    }
  }, []);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (ref.current && connectionStarted) {
      const rect = ref.current.getBoundingClientRect();
      setPointerCoords(event.clientX - rect.x, event.clientY - rect.y);
    }
  }

  return (
    <div className="relative w-full h-full" ref={ref} onPointerMove={handlePointerMove}>
      <InstanceLayer id={id}>
        {Object.values(dropped).map((props) => {
          return <Instance {...props} key={props.id}/>;
        })}
      </InstanceLayer>
      <ConnectionsLayer />
    </div>
  );
}

function InstanceLayer({ id, children }: { id: string; children?: React.ReactNode }) {
  const { ref } = useDroppable({ id });
  const cancelConnection = useComposerStore((state) => state.cancelConnection);
  return (
    <div className="absolute inset-0 bg-amber-50" ref={ref} onClick={cancelConnection}>
      {children}
    </div>
  );
}

