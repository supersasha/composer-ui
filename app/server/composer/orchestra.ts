import fs from 'fs';
import { join } from 'path';
import { getInstr } from './instrument-db';
import { Links } from './links';
import { Instance, InstanceOptions } from './instance';
import { Composition } from './composition';
import { record } from './sequencer';
import { Orchestra as OrchestraSpec } from '../../json-types/orchestra';

export interface OrchestraOptions {
  beatsPerBar: number;
  beatsPerMinute: number;
}

export class Orchestra {
  // Это вся схема, которая включает инструменты и связи между ними.

  private instances: Record<string, Instance> = {};
  private links = new Links();
  private options: OrchestraOptions;
  private midiInst?: string;
  private midiVol: number = 0;
  private alwaysOnInsts: Set<string> = new Set();

  constructor(options: Partial<OrchestraOptions> = {}) {
    this.options = {
      beatsPerBar: 4,
      beatsPerMinute: 60,
      ...options
    };
  }

  static from(spec: OrchestraSpec) {
    const orc = new Orchestra({ beatsPerMinute: spec.tempo });
    for (const inst of spec.instances) {
      orc.addInstance(inst.instr, inst.name, {
        overrides: inst.overrides,
        preset: inst.preset
      });
    }
    for (const link of spec.audioLinks) {
      orc.linkArr(link.from, ['L', 'R'], link.to, ['L', 'R']);
    }
    if (spec.midiInst) {
      orc.midi(spec.midiInst);
    }
    const alwaysOn = new Set(
      spec.instances
        .filter(({ instr }) => getInstr(instr).alwaysOn)
        .map(({ name }) => name)
    );
    orc.alwaysOn(...alwaysOn.values());
    return orc;
  }

  midi(inst: string, voldb: number = 0) {
    if (!this.instances[inst]) {
      throw new Error(`No instance for MIDI: "${inst}"`);
    }
    this.midiInst = inst;
    this.midiVol = voldb;
  }

  addInstance(
    instr: string,
    name: string,
    options: Partial<InstanceOptions> = {},
  ) {
    if (!name) {
      name = instr;
    }
    const inst = new Instance(instr, name, {
      beatsPerBar: this.options.beatsPerBar,
      ...options,
    });
    this.instances[inst.name] = inst;
    return inst;
  }

  alwaysOn(...insts: string[]) {
    for (const inst of insts) {
      this.alwaysOnInsts.add(inst);
    }
  }

  getInstance(name: string) {
    return this.instances[name];
  }

  linkArr(fromInst: string, outputs: string[], toInst: string, inputs: string[]) {
    if (outputs.length !== inputs.length) {
      throw new Error('Number of outputs does not match number of outputs');
    }
    for (let i = 0; i < outputs.length; i++) {
      this.link(fromInst, outputs[i], toInst, inputs[i]);
    }
  }

  link(fromInst: string, outputName: string, toInst: string, inputName: string) {
    const output = getInstr(this.instances[fromInst].instr)?.outputs[outputName];
    const input = getInstr(this.instances[toInst].instr)?.inputs[inputName];
    if (!output) {
      throw new Error(`Output not exists: (${fromInst}, ${outputName})`);
    }
    if (!input) {
      throw new Error(`Input not exists: (${toInst}, ${inputName})`);
    }
    this.links.link(
      {
        instr: this.instances[fromInst].instr,
        inst: fromInst,
        name: outputName,
        rate: output.rate,
      },
      {
        instr: this.instances[toInst].instr,
        inst: toInst,
        name: inputName,
        rate: input.rate,
      }
    );
  }

  generate(): string {
    const instrs = this.sortedInstrs();
    let res = this.generateHeader();
    res += this.generateEssentials();
    res += this.generateAux();
    for (const instr of instrs) {
      res += this.generateInstr(instr);
      res += this.links.generateConnectInstr(instr);
    }
    res += this.generateFooter();
    return res;
  }

  private sortedInstrs(): string[] {
    const instrs = this.links.sortedInstrs();
    const instrSet = new Set(instrs);
    // Добавим еще те, которые не слинкованы.
    for (const inst of Object.values(this.instances)) {
      if (!instrSet.has(inst.instr)) {
        instrs.push(inst.instr);
      }
    }
    return instrs;
  }

  recordComposition(comp: Composition, skip = 0) {
    for (const inst of Object.values(this.instances)) {
      record(inst, comp.sequence(inst.name, skip));
    }
  }

  private generateHeader(): string {
    return `<CsoundSynthesizer>
<CsOptions>
-Ma -odac
</CsOptions>
<CsInstruments>
`;
  }

  private generateFooter(): string {
    return `
</CsInstruments>
<CsScore>
t 0 ${this.options.beatsPerMinute}
${this.generateAlwaysOn()}
${this.generateScore()}
</CsScore>
</CsoundSynthesizer>
`;
  }

  private generateAlwaysOn(): string {
    let res = '';
    const instrInstCounts: Record<string, number> = {};
    for (const name of this.alwaysOnInsts) {
      const inst = this.instances[name];
      const instr = inst.instr;
      if (!instrInstCounts[instr]) {
        instrInstCounts[instr] = 0;
      }
      res += `i "${instr}.${instrInstCounts[instr]+1}" 0 -1 0 0 "${name}"\n`;
      instrInstCounts[instr]++;
    }
    return res;
  }

  private generateScore(): string {
    return `
${this.generateSetParamsDefault()}
${this.links.generateConnectors()}
${this.generateMidiRouter()}
${this.generateKnobsHandler()}
${this.generateNotes()}
`;
  }

  private generateKnobsHandler(): string {
    return 'i "KnobsHandler" 0 z';
  }

  private generateMidiRouter(): string {
    if (!this.midiInst) {
      return '';
    }
    return `i "MidiRouter" 0 z "${
      this.instances[this.midiInst].instr
    }" "${
      this.midiInst
    }" ${
      this.midiVol
    }\n`;
  }

  private generateNotes(): string {
    let res = '';
    for (const inst of Object.values(this.instances)) {
      res += inst.generateNotes();
    }
    return res;
  }

  private generateSetParamsDefault(): string {
    let res = '';
    for (const inst of Object.values(this.instances)) {
      res += inst.generateInit();
    }
    return res;
  }

  private generateInstr(instr: string): string {
    const filename = join(process.cwd(), `/app/csound/${instr}.csd`);
    const content = fs.readFileSync(filename, { encoding: 'utf8' });
    const m = content.match(/\<CsInstruments\>(.*)\<\/CsInstruments\>/s);
    if (!m) {
      throw new Error(`CsInstruments section not found for '${instr}'`);
    }
    const csInstruments = m[1];
    return csInstruments.replace(/^#include.*$/m, '').replace(/^chn_k.*$/mg, '') + '\n';
  }

  private generateEssentials(): string {
    const filename = join(process.cwd(), `/app/csound/essentials.orc`);
    let content = fs.readFileSync(filename, { encoding: 'utf8' });
    content = content.replace(/^#.*$/mg, '');
    return content;
  }

  private generateAux(): string {
    const filename = join(process.cwd(), `/app/csound/aux.orc`);
    const content = fs.readFileSync(filename, { encoding: 'utf8' });
    return content;
  }
}

