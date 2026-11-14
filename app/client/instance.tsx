import styles from './instance.module.css';

export interface InstanceProps {
  name: string;
  x: number;
  y: number;
}

export function Instance({ name, x, y }: InstanceProps) {
  return <div className={styles.instance} style={{ left: x, top: y }}>{name}</div>
}
