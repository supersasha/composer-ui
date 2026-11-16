import { useDraggable } from '@dnd-kit/react';
import styles from './instance.module.css';

export type InstanceState = {
  instr: string;
  id: string;
  x: number;
  y: number;
};


export function Instance({ id, x, y }: InstanceState) {
  const { ref } = useDraggable({ id });
  const parts = id.split('-');
  const title = `${parts[0]}${parts[2]}`;
  return (
    <div className={styles.instance} style={{ left: x, top: y }} ref={ref}>
      <div className={styles.ports}>
        <div className={`${styles.ring} ${styles.input}`}></div>
      </div>
      <div className={styles.title}>{title}</div>
      <div className={styles.ports}>
        <div className={`${styles.ring} ${styles.output}`}></div>
      </div>
    </div>
  );
}
