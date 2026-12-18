import { useId } from 'react';
import { defaultView, usePianoRollStore } from './piano-roll-store';
import { scales } from './scales';
import { cn } from './utils';

const notes = ['C', 'C#/Db', 'D', 'D#/Eb', 'E', 'F', 'F#/Gb', 'G', 'G#/Ab', 'A', 'A#/Bb', 'B'];

export function PianoViewPanel() {
  const id = useId();
  const viewIn = usePianoRollStore((state) => state.view);
  const setNote = usePianoRollStore((state) => state.setViewBaseNote);
  const setScale = usePianoRollStore((state) => state.setViewScale);
  const view = viewIn ?? defaultView();

  return (
    <div className="p-2">
      <label className="block" htmlFor={id+'-bn'}>Base note:</label>
      <select
        className="w-full"
        id={id+'-bn'}
        value={view.baseNote}
        onChange={(e) => {
          const val = parseInt(e.target.value);
          setNote(isNaN(val) ? -1 : val);
        }}
      >
        <option value={-1}></option>
        {
          notes.map((n, i) => <option value={i} key={n}>{n}</option>)
        }
      </select>

      <label className="block" htmlFor={id+'-sc'}>Scale:</label>
      <select
        className="w-full"
        id={id+'-sc'}
        value={view.scale}
        onChange={(e) => setScale(e.target.value)}
      >
        <option value={''}></option>
        {
          scales.map((scale) => {
            const short = scale.name.substring(0, 15);
            return (
              <option value={scale.name} key={scale.name} title={scale.name}>
                {short + (short === scale.name ? '' : '…')}
              </option>
            );
          })
        }
      </select>
    </div>
  );
}
