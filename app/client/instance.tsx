import { useDraggable } from '@dnd-kit/react';
import styles from './instance.module.css';
import { InstanceState, useComposerStore } from './state';
import { useEffect, useRef } from 'react';

export function Instance({ id, name, x, y }: InstanceState) {
  const { ref } = useDraggable({ id });
  const inPortRef = useRef<HTMLDivElement>(null);
  const outPortRef = useRef<HTMLDivElement>(null);
  const setPortCoords = useComposerStore((state) => state.setPortCoords);
  const startConnection = useComposerStore((state) => state.startConnection);
  const endConnection = useComposerStore((state) => state.endConnection);
  const removeConnection = useComposerStore((state) => state.removeConnection);
  const removeInstance = useComposerStore((state) => state.removeInstance);
  const connectionInstanceId = useComposerStore((state) => state.startedConnection?.instanceId);

  // На случай, если schemeCoords вычисляются позже (почему? ХЗ)
  const schemeCoords = useComposerStore((state) => state.schemeCoords);

  useEffect(() => {
    if (inPortRef.current) {
      const rect = inPortRef.current.getBoundingClientRect();
      setPortCoords(id, 'in', (rect.right + rect.left) / 2, (rect.bottom + rect.top) / 2);
    }
    if (outPortRef.current) {
      const rect = outPortRef.current.getBoundingClientRect();
      setPortCoords(id, 'out', (rect.right + rect.left) / 2, (rect.bottom + rect.top) / 2);
    }
  }, [x, y, schemeCoords]);

  return (
    <div className={styles.instance} style={{ left: x, top: y }} ref={ref}>
      <div className={styles.close}>
        <svg width="100%" height="100%" onClick={() => removeInstance(id)}>
          <line x1={2} y1={2} x2={10} y2={10}></line>
          <line x1={10} y1={2} x2={2} y2={10}></line>
        </svg>
      </div>
      <div className={styles.ports}>
        <div
          className={`${styles.ring} ${styles.input}`}
          ref={inPortRef}
          onClick={(event) => {
            event.stopPropagation();
            if (!connectionInstanceId) {
              removeConnection(id);
            } else if (connectionInstanceId !== id) {
              endConnection(id);
            }
          }}
        >
        </div>
      </div>
      <div className={styles.title}>{name}</div>
      <div className={styles.ports}>
        <div
          className={`${styles.ring} ${styles.output}`}
          ref={outPortRef}
          onClick={(event) => {
            event.stopPropagation();
            if (!connectionInstanceId) {
              startConnection(id);
            }
          }}
        >
        </div>
      </div>
    </div>
  );
}
