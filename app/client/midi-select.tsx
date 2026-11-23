import { useComposerStore } from "./state";
import { ChangeEvent } from "react";

export type MidiSelectProps = {
  id: string;
}

export function MidiSelect(props: MidiSelectProps) {
  const { id } = props;
  const instances = useComposerStore((state) => state.instances);
  const midiInstance = useComposerStore((state) => state.midiInstance);
  const setMidiInstance = useComposerStore((state) => state.setMidiInstance);
  function handleChange(e: ChangeEvent<HTMLSelectElement>) {
    setMidiInstance(e.target.value);
  }
  return (
    <div>
      <label htmlFor={id}>MIDI instance:</label>
      <select name={id} id={id} value={midiInstance ?? ''} onChange={handleChange}>
        <option value="">Not selected</option>
        {Object.values(instances).map(({ id, name }) => (
          <option value={id} key={id}>{name}</option>
        ))}
      </select>
    </div>
  );
}
