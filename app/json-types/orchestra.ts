export interface Instance {
  instr: string;
  name: string;
  overrides: Record<string, number>;
  preset?: string;
}

export interface AudioLink {
  from: string;
  to: string;
}

export interface Note {
  midiKey: number;
  start: number;
  len: number;
}

export interface Variation {
  name: string;
  inst: string;
  bars: number;
  notes: Note[];
}

export interface CompositionChange {
  type: 'play' | 'stop';
  instance: string;
  variation?: string;
}

export interface CompositionStep {
  cycles: number;
  changes: CompositionChange[];
}

export interface Composition {
  variations: Variation[];
  steps: CompositionStep[];
}

export interface Orchestra {
  tempo: number;
  instances: Instance[];
  audioLinks: AudioLink[];
  midiInst?: string;
  composition?: Composition;
}
