import styles from './connections.module.css';

export function ConnectionsLayer() {
  return (
    <svg className={styles['connections-layer']}>
      <line
        x1={100} y1={100}
        x2={200} y2={200}
        strokeWidth={4}
        stroke="#158"
        strokeLinecap="round"
      />
    </svg>
  );
}
