import { create } from 'zustand';
import { mutative } from 'zustand-mutative';

export type Point = {
  x: number;
  y: number;
};

export type InstancePort = {
  coords?: Point;
}

export type InstancePorts = {
  in: InstancePort;
  out: InstancePort;
}

export type InstanceState = {
  instr: string;
  id: string;
  name: string;
  x: number;
  y: number;
  ports: InstancePorts;
};

export interface State {
  instances: Record<string, InstanceState>;
  instrCnt: Record<string, number>;
  schemeCoords?: Point;
}

export interface Actions {
  dropInstance(srcId: string, x: number, y: number): void;
  setPortCoords(instanceId: string, what: keyof InstancePorts, x: number, y: number): void;
  setSchemeCoords(x: number, y: number): void;
}

export const useComposerStore = create<State & Actions>()(
  mutative(
    (set) => ({
      instances: {},
      instrCnt: {},

      dropInstance: (srcId, x, y) =>
        set((state) => {
          const inst = state.instances[srcId];
          if (!inst) {
            const newCnt = (state.instrCnt[srcId] || 0) + 1;
            state.instrCnt[srcId] = newCnt;
            const id = `${srcId}-inst-${newCnt}`;
            const name = `${srcId}${newCnt}`;
            const newItem = {
              instr: srcId,
              id,
              name,
              x, y,
              ports: {
                in: {},
                out: {},
              },
            };
            state.instances[id] = newItem;
          } else {
            inst.x = x;
            inst.y = y;
          }
        }),

      setPortCoords: (instanceId, what, x, y) =>
        set((state) => {
          const inst = state.instances[instanceId];
          if (!inst) {
            return;
          }
          inst.ports[what].coords = {
            x: x - state.schemeCoords!.x,
            y: y - state.schemeCoords!.y
          };
        }),

      setSchemeCoords: (x, y) =>
        set((state) => {
          state.schemeCoords = { x, y };
        }),
    })
  )
);

