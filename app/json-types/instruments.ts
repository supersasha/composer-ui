export type Rate = 'i' | 'k' | 'a';

export type Input = {
  rate: Rate;
  init: number;
  min?: number;
  max?: number;
};

export type Output = {
  rate: Rate;
};

export interface InstrumentDeclaration {
  name: string;
  inputs: Record<string, Input>;
  outputs: Record<string, Output>;
  presets?: Record<string, Record<string, number>>;
  alwaysOn?: boolean;
}

export type InstrumentsDb = Record<string, InstrumentDeclaration>;
