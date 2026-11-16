'use client'

import { useDroppable } from '@dnd-kit/react';
import styles from './scheme.module.css';
import { Instance } from './instance';
import { InstanceState, useComposerStore } from './state';
import { ConnectionsLayer } from './connections';
import { useEffect, useRef } from 'react';

export function Scheme({ id, dropped }: { id: string, dropped: Record<string, InstanceState> }) {
  const ref = useRef<HTMLDivElement>(null);
  const setSchemeCoords = useComposerStore((state) => state.setSchemeCoords);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setSchemeCoords(rect.x, rect.y);
    }
  }, []);

  return (
    <div className={styles.scheme} ref={ref}>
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
  return (
    <div className={styles['instance-layer']} ref={ref}>
      {children}
    </div>
  );
}

