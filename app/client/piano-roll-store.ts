import { create } from 'zustand';
import { mutative } from 'zustand-mutative';
import { Note } from './note-track-ops';
import { useComposerStore } from './state';

export type Settings = {
  beatsPerBar: number;
  pixelsPerBeat: number;
  lowestMidiKey: number;
  highestMidiKey: number;
  snapSubdivision: number;
}

export type Variation = {
  bars: number;

  // MIDI Key -> Note[]
  tracks: Record<number, Note[]>;
}

export type State = {
  settings: Settings;
  activeInstanceId: string;
  activeVariation: string;

  // instanceId -> variation -> PianoRoll
  rolls: Record<string, Record<string, Variation>>;
};

export type Actions = {
  setTrack(instanceId: string, variation: string, midiKey: number, notes: Note[]): void;
  addVariation(instanceId: string, name: string, bars: number): void;
  setBars(instanceId: string, variation: string, bars: number): void;
  removeVariation(instanceId: string, variation: string): void;
  removeInstance(instanceId: string): void;
  setActiveInstanceId(instanceId: string): void;
  setActiveVariation(variation: string): void;
};

export const usePianoRollStore = create<State & Actions>()(
  mutative(
    (set) => ({
      settings: {
        beatsPerBar: 4,
        pixelsPerBeat: 100,
        lowestMidiKey: 36,
        highestMidiKey: 84,
        snapSubdivision: 4,
      },

      // TODO: remove all inside rolls
      rolls: {
      },

      activeInstanceId: '',
      activeVariation: '',

      setTrack: (instanceId, variation, midiKey, notes) =>
        set((state) => {
          state.rolls[instanceId][variation].tracks[midiKey] = notes;
        }),

      addVariation: (instanceId, name, bars) =>
        set((state) => {
          if (!state.rolls[instanceId]) {
            state.rolls[instanceId] = {};
          }
          state.rolls[instanceId][name]= { bars, tracks: {}};
        }),

      setBars: (instanceId, variation, bars) =>
        set((state) => {
          state.rolls[instanceId][variation].bars = bars;
        }),

      removeVariation: (instanceId, variation) =>
        set((state) => {
          delete state.rolls[instanceId][variation];
        }),

      setActiveInstanceId: (instanceId) =>
        set((state) => {
          state.activeInstanceId = instanceId;
        }),

      setActiveVariation: (variation) =>
        set((state) => {
          state.activeVariation = variation;
        }),

      removeInstance: (instanceId) =>
        set((state) => {
          delete state.rolls[instanceId];
          state.activeInstanceId = '';
          state.activeVariation = '';
        }),
    })
  )
);

useComposerStore.subscribe(
  (state) => state.instances,
  (instances, _) => {
    const instId = usePianoRollStore.getState().activeInstanceId;
    if (instId && !instances[instId]) {
      usePianoRollStore.getState().removeInstance(instId);
    }
  }
);

if (typeof window !== 'undefined') {
  (window as any).pianoRollStore = usePianoRollStore;
}
