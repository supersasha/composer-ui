import { create } from 'zustand';
import { mutative } from 'zustand-mutative';
import { Note } from './note-track-ops';
import { useComposerStore } from './state';
import { getInstr } from './instruments-db';

export type Settings = {
  tempo: number;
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

export type CompositionChange = {
  type: 'play';
  instance: string;
  variation: string;
} | {
  type: 'stop';
  instance: string;
}

export type CompositionStep = {
  cycles: number;
  changes: CompositionChange[];
}

export type Composition = {
  steps: CompositionStep[];
}

export type View = {
  scale: string;
  baseNote: number;
}

export type State = {
  settings: Settings;
  activeInstanceId: string;
  activeVariation: string;

  // instanceId -> variation -> PianoRoll
  rolls: Record<string, Record<string, Variation>>;
  composition: Composition;

  view?: View;
  activePanel?: string;
};

export type Actions = {
  setTrack(instanceId: string, variation: string, midiKey: number, notes: Note[]): void;
  addVariation(instanceId: string, name: string, bars: number): void;
  setBars(instanceId: string, variation: string, bars: number): void;
  removeVariation(instanceId: string, variation: string): void;
  removeInstance(instanceId: string): void;
  setActiveInstanceId(instanceId: string): void;
  setActiveVariation(variation: string): void;
  setActivePanel(item?: string): void;

  addCompositionStep(idx: number): void;
  removeCompositionStep(idx: number): void;
  addCompositionStepChange(idx: number, change: CompositionChange): void;
  removeCompositionStepChange(idx: number, chIdx: number): void;
  setCompositionStepCycles(idx: number, cycles: number): void;

  setTempo(tempo: number): void;
  zoom(inc: number): void;

  setViewScale(scale: string): void;
  setViewBaseNote(note: number): void;
};

export function defaultView(): View {
  return {
    baseNote: -1,
    scale: ''
  };
}

export const usePianoRollStore = create<State & Actions>()(
  mutative(
    (set) => ({
      settings: {
        tempo: 120,
        beatsPerBar: 4,
        pixelsPerBeat: 96,
        lowestMidiKey: 36,
        highestMidiKey: 84,
        snapSubdivision: 4
      },

      // TODO: remove all inside rolls
      rolls: {},

      composition: {
        steps: []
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
          for (const step of state.composition.steps) {
            step.changes = step.changes.filter(
              (c) => c.type !== 'play' || c.variation !== variation
            );
          }
        }),

      setActiveInstanceId: (instanceId) =>
        set((state) => {
          state.activeInstanceId = instanceId;
          if (instanceId) {
            const vars = Object.keys(state.rolls[instanceId] ?? {});
            state.activeVariation = vars.length > 0 ? vars[0] : '';
          }
        }),

      setActiveVariation: (variation) =>
        set((state) => {
          state.activeVariation = variation;
        }),

      removeInstance: (instanceId) =>
        set((state) => {
          delete state.rolls[instanceId];
          if (instanceId === state.activeInstanceId) {
            state.activeInstanceId = '';
            state.activeVariation = '';
          }
          for (const step of state.composition.steps) {
            step.changes = step.changes.filter((c) => c.instance !== instanceId);
          }
        }),

      addCompositionStep: (idx) =>
        set((state) => {
          state.composition.steps.splice(idx, 0, { cycles: 1, changes: [] });
        }),

      addCompositionStepChange: (idx, change) =>
        set((state) => {
          const newChanges = state
            .composition
            .steps[idx]
            .changes
            .filter(({ instance }) => instance !== change.instance);
          newChanges.push(change);
          state.composition.steps[idx].changes = newChanges;
        }),

      setCompositionStepCycles: (idx, cycles) =>
        set((state) => {
          state.composition.steps[idx].cycles = cycles;
        }),

      removeCompositionStep: (idx) =>
        set((state) => {
          state.composition.steps.splice(idx, 1);
        }),

      removeCompositionStepChange: (idx, chIdx) =>
        set((state) => {
          state.composition.steps[idx].changes.splice(chIdx, 1);
        }),

      setTempo: (tempo) =>
        set((state) => {
          state.settings.tempo = tempo;
        }),

      zoom: (inc) =>
        set((state) => {
          if (inc > 0) {
            state.settings.snapSubdivision *= 2;
            state.settings.pixelsPerBeat *= 2;
          } else if (inc < 0) {
            state.settings.snapSubdivision /= 2;
            state.settings.pixelsPerBeat /= 2;
          }
        }),

      setViewScale: (scale) =>
        set((state) => {
          if (!state.view) {
            state.view = defaultView();
          }
          state.view.scale = scale;
        }),

      setViewBaseNote: (note) =>
        set((state) => {
          if (!state.view) {
            state.view = defaultView();
          }
          state.view.baseNote = note;
        }),

      setActivePanel: (item) =>
        set((state) => {
          state.activePanel = item;
        }),
    })
  )
);

useComposerStore.subscribe(
  (state) => state.instances,
  (instances, _) => {
    const prState = usePianoRollStore.getState();
    for (const instId of Object.keys(prState.rolls)) {
      if (!instances[instId]) {
        prState.removeInstance(instId);
      }
    }
    if (!instances[prState.activeInstanceId]) {
      prState.removeInstance(prState.activeInstanceId);
      for (const inst of Object.values(instances)) {
        if (!getInstr(inst.instr).alwaysOn) {
          prState.setActiveInstanceId(inst.id);
        }
      }
    }
    for (const step of prState.composition.steps) {
      step.changes = step.changes.filter((ch) => !!instances[ch.instance]);
    }
  }
);

if (typeof window !== 'undefined') {
  (window as any).pianoRollStore = usePianoRollStore;
}
