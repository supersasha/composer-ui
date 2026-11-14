export type Rate = 'i' | 'k' | 'a';

export type Input = {
  rate: Rate;
  init: number;
};

export type Output = {
  rate: Rate;
};

export interface InstrumentDeclaration {
  name: string;
  inputs: Record<string, Input>;
  outputs: Record<string, Output>;
  presets?: Record<string, Record<string, number>>;
}

export const INSTRUMENTS: Record<string, InstrumentDeclaration> = {
  Kick: {
    name: 'Kick',
    inputs: {
      pregain: { rate: 'k', init: 1.5 }
    },
    outputs: {
      L: { rate: 'a' },
      R: { rate: 'a' },
    }
  },
  Clap: {
    name: 'Clap',
    inputs: {},
    outputs: {
      L: { rate: 'a' },
      R: { rate: 'a' },
    }
  },
  HiHat: {
    name: 'HiHat',
    inputs: {
      cutoff: { rate: 'k', init: 8000 },

      // это длительность фазы release. $dur надо ставить чуть больше нуля
      len: { rate: 'i', init: 1.0 },
    },
    outputs: {
      L: { rate: 'a' },
      R: { rate: 'a' },
    }
  },
  Pluck: {
    name: 'Pluck',
    inputs: {
      pluck: { rate: 'i', init: 0.15 },
      pick: { rate: 'k', init: 0.84 },
      refl: { rate: 'k', init: 0.84 },
    },
    outputs: {
      L: { rate: 'a' },
      R: { rate: 'a' },
    }
  },
  Saw: {
    name: 'Saw',
    inputs: {
      gain: { rate: 'k', init: 0.5 },
      fmodfreq: { rate: 'k', init: 5 },
      fmodamp: { rate: 'k', init: 0.3 },
      reson: { rate: 'k', init: 0.34 },
      cutoff: { rate: 'k', init: 10000 },

      envA: { rate: 'i', init: 0.01 },
      envD: { rate: 'i', init: 2.40 },
      envS: { rate: 'i', init: 0.85 },
      envR: { rate: 'i', init: 0.79 },

      fenvA: { rate: 'i', init: 0.01 },
      fenvD: { rate: 'i', init: 2.63 },
      fenvS: { rate: 'i', init: 0.12 },
      fenvR: { rate: 'i', init: 0.34 },
    },
    outputs: {
      L: { rate: 'a' },
      R: { rate: 'a' },
    },
  },
  SuperSaw: {
    name: 'SuperSaw',
    inputs: {
      cutoff: { rate: 'k', init: 5000 },
      detune: { rate: 'k', init: 0.01 },
      envA: { rate: 'i', init: 0.02 },
      envD: { rate: 'i', init: 0.5 },
      envS: { rate: 'i', init: 0.5 },
      envR: { rate: 'i', init: 0.5 },
    },
    outputs: {
      L: { rate: 'a' },
      R: { rate: 'a' },
    },
  },
  Silence: {
    name: 'Silence',
    inputs: {},
    outputs: {},
  },
  PrePiano: {
    name: 'PrePiano',
    inputs: {},
    outputs: {
      L: { rate: 'a' },
      R: { rate: 'a' },
    },
  },
  KeysFm: {
    name: 'KeysFm',
    inputs: {
      QFreq: { rate: 'k', init: 5.0 },
      ModEnvFrom: { rate: 'i', init: 6.3 },
      ModEnvAt: { rate: 'i', init: 0.02 },
      ModEnvTo: { rate: 'i', init: 0.5 },
      EnvA: { rate: 'i', init: 0.02 },
      EnvD: { rate: 'i', init: 0.5 },
      EnvS: { rate: 'i', init: 0.5 },
      EnvR: { rate: 'i', init: 0.5 },
      Mod2Amp: { rate: 'k', init: 1.2 },
      Mod2Freq: { rate: 'k', init: 3.8 },
    },
    outputs: {
      L: { rate: 'a' },
      R: { rate: 'a' },
    },
    presets: {
      bellish01: {
        QFreq: 5.374,
        ModEnvFrom: 16.3,
        ModEnvAt: 0.03,
      },
      wood01: {
        QFreq: 2.459,
        ModEnvFrom: 18.3,
        ModEnvTo: 0.1,
        EnvA: 0.022,
        EnvD: 0.274,
        EnvS: 0,
        EnvR: 0.07,
      },
    }
  },

  // Effects
  Reverb: {
    name: 'Reverb',
    inputs: {
      L: { rate: 'a', init: 0 },
      R: { rate: 'a', init: 0 },
      feedback: { rate: 'k', init: 0.8 },
      cutoff: { rate: 'k', init: 8000 },
    },
    outputs: {
      L: { rate: 'a' },
      R: { rate: 'a' },
    },
  },
  Echo: {
    name: 'Echo',
    inputs: {
      L: { rate: 'a', init: 0 },
      R: { rate: 'a', init: 0 },
      delay: { rate: 'i', init: 1.0 },
      feedback: { rate: 'k', init: 0.5 },
    },
    outputs: {
      L: { rate: 'a' },
      R: { rate: 'a' },
    },
  },
  Compress: {
    name: 'Compress',
    inputs: {
      L: { rate: 'a', init: 0 },
      R: { rate: 'a', init: 0 },
      ratio: { rate: 'k', init: 2.0 },
      postgain: { rate: 'i', init: 0.0 },
      threshold: { rate: 'k', init: 0.95 },
    },
    outputs: {
      L: { rate: 'a' },
      R: { rate: 'a' },
    },
  },
  Mix: {
    name: 'Mix',
    inputs: {
      L: { rate: 'a', init: 0 },
      R: { rate: 'a', init: 0 },
    },
    outputs: {
      L: { rate: 'a' },
      R: { rate: 'a' },
    },
  },
  MasterOut: {
    name: 'MasterOut',
    inputs: {
      L: { rate: 'a', init: 0 },
      R: { rate: 'a', init: 0 },
    },
    outputs: {},
  },
};

