import { Bar } from './sequencer';
import { getLCMForArray } from './utils';

type CompositionState = {
  cycles: number; // длительность состояния в циклах
  material: Record<string, string>; // map of instrument instance to variation
}

type Variation = {
  bars: Bar[];
};

export class Composition {
  private states: CompositionState[] = [];
  private currentState: CompositionState = { cycles: 0, material: {} };
  private variations: Record<string, Variation> = {};

  // Variations
  addVariation(name: string, inst: string, v: Variation) {
    const key = `${inst}:${name}`;
    this.variations[key] = v;
  }

  // Build state modifiers
  clear() {
    this.currentState = {
      cycles: 0,
      material: {},
    };
  }

  vrn(inst: string, name: string) {
    this.currentState.material[inst] = name;
    return this;
  }

  rm(inst: string) {
    delete this.currentState.material[inst];
    return this;
  }

  // Complete state
  end(cycles = 1) {
    this.currentState.cycles = cycles;
    const newState = structuredClone(this.currentState);
    this.states.push(this.currentState);
    this.currentState = newState;
    return this;
  }

  // Последовательность тактов для данного инстанса
  * sequence(inst: string, skip = 0): Generator<Bar, void, unknown> {
    for (const state of this.states) {
      if (skip > 0) {
        skip--;
        continue;
      }
      const nCycleBars = this.numberOfBarsInStateCycle(state);
      for (let i = 0; i < state.cycles; i++) {
        const varName = state.material[inst];
        if (!varName) {
          for (let j = 0; j < nCycleBars; j++) {
            yield {};
          }
          continue;
        }
        const variation = this.variations[`${inst}:${varName}`];
        const rep = nCycleBars / variation.bars.length;
        for (let j = 0; j < rep; j++) {
          for (const bar of variation.bars) {
            yield bar;
          }
        }
      }
    }
  }

  // Находим длину одного цикла для данного состояния
  private numberOfBarsInStateCycle(state: CompositionState) {
    //console.log(Object.values(state.material));
    //console.log(this.variations);
    const varLengths = Object.entries(state.material)
                             .map(([k, v]) => this.variations[`${k}:${v}`].bars.length);
    return getLCMForArray(varLengths);
  }
}
