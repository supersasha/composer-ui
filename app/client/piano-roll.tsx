import { PointerEvent, useState } from 'react';
import { usePianoRollStore } from './piano-roll-store';
import { NoteTrackOps } from './note-track-ops';
import { scales } from './scales';

export type KeyProps = {
  midiKey: number;
};

export function PianoRoll() {
  return (
    // align-items: flex-start; - Ключевое свойство:
    // отменяет сжатие высоты до видимой области
    <div className="flex w-full h-full overflow-y-auto items-start">
      <PianoKeys/>
      <NoteTracks/>
    </div>
  );
}

export function PianoKeys() {
  const { highestMidiKey, lowestMidiKey } = usePianoRollStore((state) => state.settings);
  const active = usePianoRollStore((state) =>
    !!state.activeInstanceId && !!state.activeVariation
  );
  return (
    active && <div>
      { Array.from({ length: highestMidiKey - lowestMidiKey + 1 }, (_, i) => highestMidiKey - i)
             .map((k) => isBlackKey(k)
                ? <BlackKey key={k} midiKey={k}/>
                : <WhiteKey key={k} midiKey={k}/>
              )
      }
    </div>
  );
}

export function BlackKey(props: KeyProps) {
  const { midiKey: midi } = props;
  return (
    <div
      className="w-16 h-6 bg-black text-gray-500"
    >
      {noteName(midi)}
    </div>
  );
}

export function WhiteKey(props: KeyProps) {
  const { midiKey: midi } = props;
  return (
    <div
      className="w-16 h-6 bg-white text-gray-500 border border-solid border-gray-100"
    >
      {noteName(midi)}
    </div>
  );
}

export function NoteTracks() {
  const settings = usePianoRollStore((state) => state.settings);
  const style = {
    background: noteTrackBackground(settings.beatsPerBar, settings.pixelsPerBeat),
  };
  return (
    <div className="w-full overflow-x-auto" style={style}>
      {
        Array
        .from(
          { length: settings.highestMidiKey - settings.lowestMidiKey + 1 },
          (_, i) => settings.highestMidiKey - i
        )
        .map((k) =>
          <NoteTrack key={k} midiKey={k}/>
        )
      }
    </div>
  );
}

export function NoteTrack(props: KeyProps) {
  const activeInstanceId = usePianoRollStore((state) => state.activeInstanceId);
  const activeVariation = usePianoRollStore((state) => state.activeVariation);
  const { midiKey } = props;
  const { beatsPerBar, pixelsPerBeat, snapSubdivision } = usePianoRollStore((state) => state.settings);
  const bars = usePianoRollStore((state) => state.rolls[activeInstanceId]?.[activeVariation]?.bars);
  const track = usePianoRollStore((state) => state.rolls[activeInstanceId]?.[activeVariation]?.tracks[midiKey]);
  const setTrack = usePianoRollStore((state) => state.setTrack);
  const [start, setStart] = useState<number>();
  const [end, setEnd] = useState<number>();
  const view = usePianoRollStore((state) => state.view);

  if (!activeInstanceId || !activeVariation) {
    return null;
  }
  const style: Record<string, any> = {
    width: bars * beatsPerBar * pixelsPerBeat,
  };
  if (midiKey === 60) {
    style.backgroundColor = '#feeecc80';
  }
  if (view && view.baseNote !== -1 && view.scale) {
    const scale = scales.find((s) => s.name === view.scale);
    if (scale) {
      let found = false;
      for (const st of scale.semitones) {
        if ((st + view.baseNote) % 12 === midiKey % 12) {
          found = true;
          break;
        }
      }
      if (found) {
        style.backgroundColor = '#e4f0dc80';
      }
    }
  }

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = e.currentTarget.getBoundingClientRect();
    const start = NoteTrackOps.fromPxSnap(
      e.clientX - rect.left, pixelsPerBeat, snapSubdivision
    );
    if (!NoteTrackOps.hasCollisions(track || [], { start, len: 0 })) {
      setStart(start);
    }
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (start === undefined) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const end = NoteTrackOps.fromPxSnap(
      e.clientX - rect.left, pixelsPerBeat, snapSubdivision
    );
    const note = NoteTrackOps.limitLen(track || [], { start, len: end - start});
    if (note) {
      setEnd(note.start + note.len);
    }
  }

  function handlePointerUp(e: PointerEvent<HTMLDivElement>) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setStart(undefined);
    setEnd(undefined);
    if (e.ctrlKey && track) {
      const rect = e.currentTarget.getBoundingClientRect();
      const point = NoteTrackOps.fromPx(
        e.clientX - rect.left, pixelsPerBeat
      );
      const newTrack = NoteTrackOps.remove(track, point);
      setTrack(activeInstanceId, activeVariation, midiKey, newTrack);
    } else if (start !== undefined && end !== undefined && start < end) {
      const note = { start, len: end - start };
      const newTrack = NoteTrackOps.add(track || [], note);
      setTrack(activeInstanceId, activeVariation, midiKey, newTrack);
    }
  }

  return (
    <div
      className="relative h-6 [border-bottom:1px_solid_#ddd]"
      style={style}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      { (start !== undefined && end !== undefined)
        ? <Note
            left={NoteTrackOps.toPx(start, pixelsPerBeat)}
            width={NoteTrackOps.toPx(end-start, pixelsPerBeat)}
          />
        : undefined
      }
      { track && track.map((note) =>
        <Note
          left={NoteTrackOps.toPx(note.start, pixelsPerBeat)}
          width={NoteTrackOps.toPx(note.len, pixelsPerBeat)}
          key={note.start}
        />
        )
      }
    </div>
  );
}

export type NoteProps = {
  left: number;
  width: number;
};

export function Note(props: NoteProps) {
  return (
    <div
      className="absolute h-full bg-[#749f73] border border-dotted border-green-50"
      style={props}
    />
  );
}

function noteTrackBackground(beatsPerBar: number, pixelsPerBeat: number) {
  return `local
    repeating-linear-gradient(
      to right,
      #999 0 1px,
      transparent 1px ${beatsPerBar * pixelsPerBeat}px
    ),
    local repeating-linear-gradient(
      to right,
      #ccc 0 1px,
      transparent 1px ${pixelsPerBeat}px
    ),
    local repeating-linear-gradient(
      to right,
      #eee 0 1px,
      transparent 1px ${pixelsPerBeat / 2}px
    ),
    local linear-gradient(
      to right,
      color-mix(in oklab, saddlebrown 30%, transparent) 0,
      transparent ${pixelsPerBeat / 4}px
    )
`;
}

const BLACK_KEY_OFFSETS = new Set([1, 3, 6, 8, 10]);

export function isBlackKey(midiKey: number): boolean {
  if (!Number.isInteger(midiKey) || midiKey < 0 || midiKey > 127) {
    throw new RangeError('MIDI key must be an integer between 0 and 127');
  }

  return BLACK_KEY_OFFSETS.has(midiKey % 12);
}

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export function noteName(midiKey: number): string {
  const octave = Math.floor(midiKey / 12) - 1;
  const note = midiKey % 12;
  return NOTE_NAMES[note] + octave;
}
