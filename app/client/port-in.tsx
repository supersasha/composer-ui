import { ComponentPropsWithRef } from 'react';
import styles from './instance.module.css';
import { useComposerStore } from './state';

export type PortInProps = ComponentPropsWithRef<'div'> & {
  instanceId: string;
}

export function PortIn({ ref, instanceId }: PortInProps) {
  const endConnection = useComposerStore((state) => state.endConnection);
  const removeConnection = useComposerStore((state) => state.removeConnection);
  const connectionInstanceId = useComposerStore((state) => state.startedConnection?.instanceId);
  return (
    <div
      className={`${styles.ring} ${styles.input}`}
      ref={ref}
      onClick={(event) => {
        event.stopPropagation();
        if (!connectionInstanceId) {
          removeConnection(instanceId);
        } else if (connectionInstanceId !== instanceId) {
          endConnection(instanceId);
        }
      }}
    >
    </div>
  );
}
