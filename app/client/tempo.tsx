import styles from './tempo.module.css';
import { useId } from 'react';
import { usePianoRollStore } from './piano-roll-store';
import { IntegerInput } from './integer-input';

export function Tempo() {
  const id = useId();
  const tempo = usePianoRollStore((state) => state.settings.tempo);
  const setTempo = usePianoRollStore((state) => state.setTempo);

  return (
    <div className={styles.tempo}>
      <label htmlFor={id}>Tempo:</label>
      <IntegerInput
        id={id}
        min={10}
        max={360}
        dflt={tempo}
        onChange={(val) => setTempo(val)}
      />
    </div>
  );
}

