import { getInstr } from './instrument-db';

export interface InstanceOptions {
  beatsPerBar: number;
  overrides: Record<string, number>;
  preset: string;
}

export class Instance {
  private recordedNotes: Record<string, number>[] = [];
  private options: InstanceOptions;
  constructor(
    public instr: string,
    public name: string,
    options: Partial<InstanceOptions> = {},
  ) {
    this.options = {
      beatsPerBar: 4,
      overrides: {},
      preset: '',
      ...options,
    };
  }

  beatsPerBar() {
    return this.options.beatsPerBar;
  }

  record(note: Record<string, number>) {
    this.recordedNotes.push(note);
  }

  alwaysOn() {
    this.recordedNotes.push({
      $start: 0,
      $dur: -1,
    });
  }

  generateInit(): string {
    const spec = getInstr(this.instr);
    let res = '';
    const preset = this.options.preset;
    for (const inpName of Object.keys(spec.inputs)) {
      if (spec.inputs[inpName].rate !== 'a') {
        let overrides = this.options.overrides[inpName];
        if (preset) {
          if (!spec.presets || !spec.presets[preset]) {
            throw new Error(`Instrument '${this.instr}' does not have preset '${this.options.preset}'`);
          }
          overrides = spec.presets[this.options.preset][inpName];
        }
        const val = overrides ?? spec.inputs[inpName].init;
        res += `i "SetParam" 0 0 "${this.name}" "${inpName}" ${val}\n`;
      }
    }
    return res;
  }

  generateNotes(): string {
    let res = '';
    for (const note of this.recordedNotes) {
      res += this.generateNote(note);
    }
    return res;
  }

  private generateNote(note: Record<string, number>): string {
    let res = '';
    const channelParamNames: string[] = [];
    let spec = getInstr(this.instr);
    for (const k of Object.keys(note)) {
      if (k[0] !== '$' && spec.inputs[k]) {
        channelParamNames.push(k);
      }
    }
    for (const param of channelParamNames) {
      res += `i "SetParam" ${note['$start']} 0 "${this.name}" "${param}" ${note[param]}\n`;
    }
    const start = note['$start'];
    const dur = note['$dur'];
    const vel = note['$vel'] ?? 1;
    const nn = note['$note'] ?? 0;
    res += `i "${this.instr}" ${start} ${dur} ${vel} ${nn} "${this.name}"\n`;
    return res;
  }
}


