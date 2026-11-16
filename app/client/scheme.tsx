'use client'

import { useDroppable } from '@dnd-kit/react';
import styles from './scheme.module.css';
import { Instance, InstanceState } from './instance';

export function Scheme({ id, dropped }: { id: string, dropped: InstanceState[] }) {
  return (
    <InstanceField id={id}>
      {dropped.map((props) => {
        return <Instance {...props} key={props.id}/>;
      })}
    </InstanceField>
  );
}

function InstanceField({ id, children }: { id: string; children?: React.ReactNode }) {
  const { ref } = useDroppable({ id });
  return (
    <div className={styles.scheme} ref={ref}>
      {children}
    </div>
  );
}

