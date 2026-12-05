import { create } from 'zustand';
import { mutative } from 'zustand-mutative';
import { InstrumentsDb } from '../json-types/instruments';
import { subscribeWithSelector } from 'zustand/middleware';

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

export type StartedConnection = {
  instanceId: string;
  pointer?: Point;
}

export type Connection = {
  // instance IDs
  from: string;
  to: string;
};

export interface State {
  instruments: InstrumentsDb,
  instances: Record<string, InstanceState>;
  instrCnt: Record<string, number>;
  connections: Connection[];
  schemeCoords?: Point;
  startedConnection?: StartedConnection;
  overrides: Record<string, Record<string, number>>;

  csoundStatus: string;
  midiInstance?: string;
  selectedInstance?: string;
}

export interface Actions {
  setInstruments(db: InstrumentsDb): void;
  dropInstance(srcId: string, x: number, y: number): void;
  setPortCoords(instanceId: string, what: keyof InstancePorts, x: number, y: number): void;
  setSchemeCoords(x: number, y: number): void;
  startConnection(instanceId: string): void;
  endConnection(instanceId: string): void;
  cancelConnection(): void;
  removeConnection(instanceIdFrom: string, instanceIdTo: string): void;
  setPointerCoords(x: number, y: number): void;
  removeInstance(instanceId: string): void;

  setCSoundStatus(status: string): void;
  setMidiInstance(name: string): void;
  setOverride(instanceId: string, name: string, value: number): void;
  setSelectedInstance(instanceId: string): void;
}

export const useComposerStore = create<State & Actions>()(
  subscribeWithSelector(mutative(
    (set) => ({
      connections: [],
      instruments: {},
      instances: {},
      instrCnt: {},
      schemeCoords: undefined,
      startedConnection: undefined,
      overrides: {},
      csoundStatus: 'unknown',
      midiInstance: undefined,
      selectedInstance: undefined,

      setInstruments: (db) =>
        set((state) => {
          state.instruments = db
        }),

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
          if (!inst || !state.schemeCoords) {
            return;
          }
          console.log('Setting port coords to:', {what, x, y});
          inst.ports[what].coords = {
            x: x - state.schemeCoords.x,
            y: y - state.schemeCoords.y
          };
        }),

      setSchemeCoords: (x, y) =>
        set((state) => {
          console.log('Setting scheme coords to', {x, y});
          state.schemeCoords = { x, y };
        }),

      startConnection: (instanceId) =>
        set((state) => {
          state.startedConnection = { instanceId };
        }),

      endConnection: (instanceId) =>
        set((state) => {
          const from = state.startedConnection?.instanceId;
          state.startedConnection = undefined;
          const to = instanceId;
          if (!from) {
            return;
          }
          const found = state.connections.find((c) => c.from === from && c.to === to);
          if (found) {
            return;
          }
          state.connections.push({ from, to });
        }),

      setPointerCoords: (x, y) =>
        set((state) => {
          if (state.startedConnection) {
            state.startedConnection.pointer = { x, y };
          }
        }),

      cancelConnection: () =>
        set((state) => {
          if (state.startedConnection) {
            state.startedConnection = undefined;
          }
        }),
      removeConnection: (instanceIdFrom, instanceIdTo) =>
        set((state) => {
          state.connections = state.connections.filter((c) =>
            c.from !== instanceIdFrom || c.to !== instanceIdTo
          );
        }),

      removeInstance: (instanceId) =>
        set((state) => {
          state.connections = state.connections.filter(
            (c) => c.to !== instanceId && c.from !== instanceId
          );
          if (state.midiInstance === instanceId) {
            state.midiInstance = undefined;
          }
          delete state.instances[instanceId];
          if (state.selectedInstance === instanceId) {
            state.selectedInstance = undefined;
          }
        }),

      setCSoundStatus: (status) =>
        set((state) => {
          state.csoundStatus = status;
        }),

      setMidiInstance: (name) =>
        set((state) => {
          state.midiInstance = name;
        }),

      setOverride: (instanceId, name, value) =>
        set((state) => {
          if (!state.overrides[instanceId]) {
            state.overrides[instanceId] = {};
          }
          state.overrides[instanceId][name] = value;
        }),

      setSelectedInstance: (instanceId) =>
        set((state) => {
          state.selectedInstance = instanceId
        }),
    })
  ),
));

if (typeof window !== 'undefined') {
  (window as any).composerStore = useComposerStore;
}
