import { ComponentPropsWithRef } from 'react';
import { useComposerStore } from './state';

export type PortInProps = ComponentPropsWithRef<'div'> & {
  instanceId: string;
}

export function PortIn({ ref, instanceId }: PortInProps) {
  const endConnection = useComposerStore((state) => state.endConnection);
  const connectionInstanceId = useComposerStore((state) => state.startedConnection?.instanceId);
  return (
    <div
      className="col-start-2 row-start-1
        w-[0.6em] h-[0.6em]
        border-2 border-[beige]
        rounded-[0.3em]
        my-[0.2em] mx-auto
        bg-black
        hover:border-[royalblue]
      "
      ref={ref}
      onClick={(event) => {
        event.stopPropagation();
        if (connectionInstanceId && connectionInstanceId !== instanceId) {
          endConnection(instanceId);
        }
      }}
    >
    </div>
  );
}
