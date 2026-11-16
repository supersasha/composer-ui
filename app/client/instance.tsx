import { useDraggable } from '@dnd-kit/react';
import styles from './instance.module.css';
import { InstanceState, useComposerStore } from './state';
import { useEffect, useRef } from 'react';

export function Instance({ id, name, x, y }: InstanceState) {
  const { ref } = useDraggable({ id });
  const inPortRef = useRef<HTMLDivElement>(null);
  const outPortRef = useRef<HTMLDivElement>(null);
  const setPortCoords = useComposerStore((state) => state.setPortCoords);

  useEffect(() => {
    if (inPortRef.current) {
      const rect = inPortRef.current.getBoundingClientRect();
      setPortCoords(id, 'in', (rect.right + rect.left) / 2, (rect.bottom + rect.top) / 2);
    }
    if (outPortRef.current) {
      const rect = outPortRef.current.getBoundingClientRect();
      setPortCoords(id, 'out', (rect.right + rect.left) / 2, (rect.bottom + rect.top) / 2);
    }
  }, [x, y]);

  return (
    <div className={styles.instance} style={{ left: x, top: y }} ref={ref}>
      <div className={styles.ports}>
        <div className={`${styles.ring} ${styles.input}`} ref={inPortRef}></div>
      </div>
      <div className={styles.title}>{name}</div>
      <div className={styles.ports}>
        <div className={`${styles.ring} ${styles.output}`} ref={outPortRef}></div>
      </div>
    </div>
  );
}
