import { ComponentPropsWithRef } from "react";
import styles from './instance.module.css';
import { useComposerStore } from "./state";

export type PortOutProps = ComponentPropsWithRef<'div'> & {
  instanceId: string;
}

export function PortOut({ ref, instanceId }: PortOutProps) {
  const startConnection = useComposerStore((state) => state.startConnection);
  const connectionInstanceId = useComposerStore((state) => state.startedConnection?.instanceId);
  return (
    <div
      className={`${styles.ring} ${styles.output}`}
      ref={ref}
      onClick={(event) => {
        event.stopPropagation();
        if (!connectionInstanceId) {
          startConnection(instanceId);
        }
      }}
    >
    </div>
  );
}
