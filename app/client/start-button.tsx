import { Orchestra } from "../json-types/orchestra";
import { useComposerStore } from "./state";
import { wsClient } from "./ws-client";

export function StartButton() {
  const status = useComposerStore((state) => state.csoundStatus);
  const instances = useComposerStore((state) => state.instances);
  const midiInstance = useComposerStore((state) => state.midiInstance);
  const connections = useComposerStore((state) => state.connections);
  const overrides = useComposerStore((state) => state.overrides);
  let text = `...${status}...`;
  if (status === 'running') {
    text = 'Stop';
  } else if (status === 'stopped') {
    text = 'Start';
  }

  function handleClick() {
    if (status === 'stopped') {
      const midiInst = midiInstance ? instances[midiInstance].name: undefined;
      const payload: Orchestra = {
        instances: Object.values(instances).map(({ instr, id, name }) => ({
          instr,
          name,
          overrides: overrides[id] ?? {},
        })),
        audioLinks: connections.map(({ from, to }) => ({
          from: instances[from].name,
          to: instances[to].name
        })),
        midiInst
      };
      wsClient.send('csound.start', payload);
    } else if (status === 'running') {
      wsClient.send('csound.stop');
    }
  }

  return (
    <button
      disabled={status !== 'stopped' && status !== 'running'}
      onClick={handleClick}
    >
      {text}
    </button>
  );
}
