'use client'

import { useDroppable } from '@dnd-kit/react';
import styles from './scheme.module.css';
import { Instance } from './instance';

export function Scheme({ id, dropped }: { id: string, dropped: [string, number, number][] }) {
  const usedNames: Record<string, number> = {};
  return (
      <InstanceField id={id}>
        {dropped.map(([d, x, y]) => {
          if (usedNames[d] === undefined) {
            usedNames[d] = 1;
          } else {
            usedNames[d]++;
          }
          const n = `${d}${usedNames[d]}`;
          return <Instance name={n} key={n} x={x} y={y}/>;
        })}
      </InstanceField>
  );
}

function InstanceField({ id, children }: { id: string; children?: React.ReactNode }) {
  console.log('InstanceField render');
  const { ref } = useDroppable({ id });
  return (
    <div className={styles.scheme} ref={ref}>
      {children}
    </div>
  );
}

