import { useId } from 'react';
import { usePianoRollStore } from './piano-roll-store';
import { IntegerInput } from './integer-input';

export function Tempo() {
  const id = useId();
  const tempo = usePianoRollStore((state) => state.settings.tempo);
  const setTempo = usePianoRollStore((state) => state.setTempo);

  return (
    <div className="flex items-center gap-1">
      <label className="text-sm" htmlFor={id}>Tempo</label>
      <IntegerInput
        className="w-8"
        id={id}
        min={10}
        max={360}
        dflt={tempo}
        onChange={(val) => setTempo(val)}
      />
    </div>
  );
}

