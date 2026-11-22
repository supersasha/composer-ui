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

export interface Orchestra {
  instances: Instance[];
  audioLinks: AudioLink[];
  midiInst?: string;
}
