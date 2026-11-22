import { readFileSync } from 'node:fs';
import { InstrumentDeclaration, InstrumentsDb } from '../json-types/instruments';

const json = readFileSync(`${__dirname}/instruments.json`, { encoding: 'utf8' });
const instrumentsDb: InstrumentsDb = JSON.parse(json);

export function getInstr(name: string): InstrumentDeclaration {
  return instrumentsDb[name];
}

export function getInstrumentsDb(): InstrumentsDb {
  return instrumentsDb;
}
