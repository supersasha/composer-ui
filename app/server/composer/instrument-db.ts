import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { InstrumentDeclaration, InstrumentsDb } from '../../json-types/instruments';

const path = join(process.cwd(), '/app/server/composer/instruments.json');
const json = readFileSync(
  path,
  { encoding: 'utf8' }
);
const instrumentsDb: InstrumentsDb = JSON.parse(json);
delete instrumentsDb.$schema;

export function getInstr(name: string): InstrumentDeclaration {
  return instrumentsDb[name];
}

export function getInstrumentsDb(): InstrumentsDb {
  return instrumentsDb;
}
