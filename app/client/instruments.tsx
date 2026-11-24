'use client';

import styles from './instruments.module.css';
import { useDraggable } from '@dnd-kit/react';
import { useComposerStore } from './state';

export function Instruments() {
  const instruments = useComposerStore((state) => 
    state.instruments
  );
  const instrNames = Object.values(instruments).map((instr) => instr.name);
  const instrComps = instrNames.map(
    (instr) => (<Instrument name={instr} key={instr}/>)
  );
  return (
    <ul className={styles.instruments}>
      {instrComps}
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
