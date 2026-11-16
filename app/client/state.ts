import { create } from 'zustand';
import { InstanceState } from './instance';
import { mutative } from 'zustand-mutative';

export interface State {
  instances: InstanceState[];
}

export interface Actions {
  dropInstance(srcId: string, x: number, y: number): void;
}

export const useComposerStore = create<State & Actions>()(
  mutative(
    (set) => ({
      instances: [],

      dropInstance: (srcId, x, y) =>
        set((state) => {
          const idx = state.instances.findIndex(({ id }) => id === srcId);
          if (idx === -1) {
            const newItem = {
              instr: srcId,
              id: instanceId(srcId, state.instances),
              x, y,
            };
            state.instances.push(newItem);
          } else {
            state.instances[idx].x = x;
            state.instances[idx].y = y;
          }
        }),
    })
  )
);

function instanceId(srcId: string, oldDroppedList: InstanceState[]): string {
  const cnt = oldDroppedList.reduce((acc, el) =>
    el.instr === srcId ? acc + 1 : acc, 0);
  return `${srcId}-inst-${cnt+1}`;
}
