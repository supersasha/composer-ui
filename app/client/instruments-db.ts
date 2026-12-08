import { InstrumentsDb } from '../json-types/instruments';

let INSTRUMENTS: InstrumentsDb;

export function setInstruments(instruments: InstrumentsDb) {
  INSTRUMENTS = instruments;
}

export function getInstr(name: string) {
  return INSTRUMENTS[name];
}

export function getInstruments() {
  return INSTRUMENTS;
}
