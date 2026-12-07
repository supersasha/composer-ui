import { CompositionStep, CompositionChange, Note, Orchestra, Variation } from "../json-types/orchestra";
import { BEAT_VAL } from "./note-track-ops";
import { usePianoRollStore } from "./piano-roll-store";
import { useComposerStore } from "./state";
import { wsClient } from "./ws-client";

export function StartButton() {
  const status = useComposerStore((state) => state.csoundStatus);
  const instances = useComposerStore((state) => state.instances);
  const midiInstance = useComposerStore((state) => state.midiInstance);
  const connections = useComposerStore((state) => state.connections);
  const overrides = useComposerStore((state) => state.overrides);

  const rolls = usePianoRollStore((state) => state.rolls);
  const compSteps = usePianoRollStore((state) => state.composition.steps);
  const tempo = usePianoRollStore((state) => state.settings.tempo);

  let text = `...${status}...`;
  if (status === 'running') {
    text = 'Stop';
  } else if (status === 'stopped') {
    text = 'Start';
  }

  function handleClick() {

    if (status === 'stopped') {
      const variations: Variation[] = [];
      for (const instanceId of Object.keys(rolls)) {
        const vars = rolls[instanceId];
        for (const name of Object.keys(vars)) {
          const variation = vars[name];
          const notes: Note[] = [];
          for (const midiKey of Object.keys(variation.tracks).map(Number)) {
            const track = variation.tracks[midiKey];
            for (const { start, len } of track) {
              notes.push({ midiKey, start: start / BEAT_VAL, len: len / BEAT_VAL });
            }
          }
          variations.push({
            name,
            inst: instances[instanceId].name,
            bars: variation.bars,
            notes,
          });
        }
      }
      const steps: CompositionStep[] = [];
      for (const step of compSteps) {
        steps.push({
          cycles: step.cycles,
          changes: step.changes.map((ch) => {
            const res: CompositionChange = {
              type: ch.type,
              instance: instances[ch.instance].name,
            };
            if (ch.type === 'play') {
              res.variation = ch.variation;
            }
            return res;
          })
        })
      }

      const midiInst = midiInstance ? instances[midiInstance].name: undefined;
      const payload: Orchestra = {
        tempo,
        instances: Object.values(instances).map(({ instr, id, name }) => ({
          instr,
          name,
          overrides: overrides[id] ?? {},
        })),
        audioLinks: connections.map(({ from, to }) => ({
          from: instances[from].name,
          to: instances[to].name
        })),
        midiInst,
        composition: {
          variations,
          steps
        },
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
