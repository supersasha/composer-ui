type ScaleDesc = {
  name: string;
  group: string;
  semitones: Readonly<number[]>;
}

export const scales: Readonly<ScaleDesc>[] = [
  {
    name: "Ionian (Major)",
    group: "Natural",
    semitones: [0, 2, 4, 5, 7, 9, 11]
  },
  {
    name: "Aeolian (Natural Minor)",
    group: "Natural",
    semitones: [0, 2, 3, 5, 7, 8, 10]
  },
  {
    name: "Dorian",
    group: "Natural",
    semitones: [0, 2, 3, 5, 7, 9, 10]
  },
  {
    name: "Mixolydian",
    group: "Natural",
    semitones: [0, 2, 4, 5, 7, 9, 10]
  },
  {
    name: "Phrygian",
    group: "Natural",
    semitones: [0, 1, 3, 5, 7, 8, 10]
  },
  {
    name: "Lydian",
    group: "Natural",
    semitones: [0, 2, 4, 6, 7, 9, 11]
  },
  {
    name: "Locrian",
    group: "Natural",
    semitones: [0, 1, 3, 5, 6, 8, 10]
  },
  {
    name: "Minor Pentatonic",
    group: "Pentatonic & Blues",
    semitones: [0, 3, 5, 7, 10]
  },
  {
    name: "Major Pentatonic",
    group: "Pentatonic & Blues",
    semitones: [0, 2, 4, 7, 9]
  },
  {
    name: "Minor Blues",
    group: "Pentatonic & Blues",
    semitones: [0, 3, 5, 6, 7, 10]
  },
  {
    name: "Major Blues",
    group: "Pentatonic & Blues",
    semitones: [0, 2, 3, 4, 7, 9]
  },
  {
    name: "Harmonic Minor",
    group: "Harmonic",
    semitones: [0, 2, 3, 5, 7, 8, 11]
  },
  {
    name: "Phrygian Dominant",
    group: "Harmonic",
    semitones: [0, 1, 4, 5, 7, 8, 10]
  },
  {
    name: "Harmonic Major",
    group: "Harmonic",
    semitones: [0, 2, 4, 5, 7, 8, 11]
  },
  {
    name: "Double Harmonic Major (Byzantine)",
    group: "Harmonic",
    semitones: [0, 1, 4, 5, 7, 8, 11]
  },
  {
    name: "Hungarian Minor",
    group: "Harmonic",
    semitones: [0, 2, 3, 6, 7, 8, 11]
  },
  {
    name: "Lydian #2",
    group: "Harmonic",
    semitones: [0, 3, 4, 6, 7, 9, 11]
  },
  {
    name: "Super Locrian bb7 (Altered bb7)",
    group: "Harmonic",
    semitones: [0, 1, 3, 4, 6, 8, 9]
  },
  {
    name: "Melodic Minor (Jazz Minor)",
    group: "Jazz",
    semitones: [0, 2, 3, 5, 7, 9, 11]
  },
  {
    name: "Altered (Super Locrian)",
    group: "Jazz",
    semitones: [0, 1, 3, 4, 6, 8, 10]
  },
  {
    name: "Lydian Dominant",
    group: "Jazz",
    semitones: [0, 2, 4, 6, 7, 9, 10]
  },
  {
    name: "Mixolydian b6",
    group: "Jazz",
    semitones: [0, 2, 4, 5, 7, 8, 10]
  },
  {
    name: "Locrian #2 (Half-Diminished)",
    group: "Jazz",
    semitones: [0, 2, 3, 5, 6, 8, 10]
  },
  {
    name: "Dorian b2 (Phrygian #6)",
    group: "Jazz",
    semitones: [0, 1, 3, 5, 7, 9, 10]
  },
  {
    name: "Lydian Augmented",
    group: "Jazz",
    semitones: [0, 2, 4, 6, 8, 9, 11]
  },
  {
    name: "Dominant Bebop",
    group: "Jazz",
    semitones: [0, 2, 4, 5, 7, 9, 10, 11]
  },
  {
    name: "Major Bebop",
    group: "Jazz",
    semitones: [0, 2, 4, 5, 7, 8, 9, 11]
  },
  {
    name: "Dorian Bebop",
    group: "Jazz",
    semitones: [0, 2, 3, 4, 5, 7, 9, 10]
  },
  {
    name: "Whole Tone",
    group: "Jazz",
    semitones: [0, 2, 4, 6, 8, 10]
  },
  {
    name: "Diminished (Half-Whole)",
    group: "Jazz",
    semitones: [0, 1, 3, 4, 6, 7, 9, 10]
  },
  {
    name: "Diminished (Whole-Half)",
    group: "Jazz",
    semitones: [0, 2, 3, 5, 6, 8, 9, 11]
  }
];

