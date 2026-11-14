'use client';

import styles from './instruments.module.css';
import { INSTRUMENTS } from './instrument-db';
import { useDraggable } from '@dnd-kit/react';

export function Instruments() {
  const instruments = Object.values(INSTRUMENTS).map(
    (instr) => <Instrument name={instr.name} key={instr.name} />
  );
  return (
    <ul className={styles.instruments}>
      {instruments}
    </ul>
  );
}

export function Instrument(props: { name: string; }) {
  const { name } = props;
  const { ref } = useDraggable({ id: name });
  return (
    <li className={styles.instrument} ref={ref}>
      {name}
    </li>
  );
}
