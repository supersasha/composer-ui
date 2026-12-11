import { useEffect, useState } from 'react';
import { CloseButton } from './close-button';
import styles from './composition.module.css'
import { CompositionChange, usePianoRollStore, Variation } from './piano-roll-store';
import { useComposerStore } from './state';

function finalInstVar(
  rolls: Record<string, Record<string, Variation>>,
  selectedInst: string,
  selectedVar: string
): [string, string] {
  if (selectedInst && selectedVar && rolls[selectedInst]?.[selectedVar]) {
    return [selectedInst, selectedVar];
  }
  if (selectedInst && rolls[selectedInst]) {
    const varNames = Object.keys(rolls[selectedInst]);
    if (varNames.length > 0) {
      return [selectedInst, selectedVar || varNames[0]];
    }
  }
  for (const [instName, vars] of Object.entries(rolls)) {
    if (selectedVar && rolls[instName][selectedVar]) {
      return [instName, selectedVar];
    }
    const varNames = Object.keys(vars);
    if (varNames.length > 0) {
      return [instName, varNames[0]];
    }
  }
  return ['', ''];
}

export function Composition() {
  const length = usePianoRollStore((state) => state.composition.steps.length);
  const addStep = usePianoRollStore((state) => state.addCompositionStep);
  const rolls = usePianoRollStore((state) => state.rolls);
  const [it, vr] = finalInstVar(rolls, '', '');
  return (
    <div className={styles.composition}>
      <button onClick={() => addStep(0)} disabled={!it || !vr}>Add step</button>
      { it && vr &&
        Array.from({ length }).map(
          (_, idx) => <CompositionStep idx={idx} key={idx}/>
        )
      }
    </div>
  );
}

type CompositionStepProps = {
  idx: number;
}

function CompositionStep(props: CompositionStepProps) {
  const { idx } = props;
  const step = usePianoRollStore((state) => state.composition.steps[idx]);
  const [addingChange, setAddingChange] = useState(false);
  const addStepChange = usePianoRollStore((state) => state.addCompositionStepChange);
  const setCycles = usePianoRollStore((state) => state.setCompositionStepCycles);
  const addStep = usePianoRollStore((state) => state.addCompositionStep);
  const removeStep = usePianoRollStore((state) => state.removeCompositionStep);

  function handleChangeAdded(change: CompositionChange | null) {
    if (change) {
      addStepChange(idx, change);
    }
    setAddingChange(false);
  }

  return (
    <div className={styles.step}>
      <div className={styles.header}>
        <CloseButton onClick={() => removeStep(idx)}/>
      </div>
      <div className={styles.body}>
        <div className={styles.content}>
          <div className={styles.cycles}>
            <div>
              <button onClick={() => setCycles(idx, step.cycles+1)}>+</button>
            </div>
            <div>
              {step.cycles}
            </div>
            <div>
              <button onClick={() => setCycles(idx, Math.max(1, step.cycles-1))}>&minus;</button>
            </div>

          </div>
          <div className={styles.changes}>
            {
              step.changes.map((_, chIdx) =>
                <StepChange stepIdx={idx} changeIdx={chIdx} key={chIdx}/>
              )
            }
          </div>
        </div>
        { !addingChange && 
          <div className={styles.buttons}>
            <button onClick={() => setAddingChange(true)}>Add change</button>
            <button onClick={() => addStep(idx+1)}>Step below</button>
          </div>
        }
        { addingChange &&
          <AddChangeDialog onChangeAdded={handleChangeAdded}/>
        }
      </div>
    </div>
  );
}

type AddChangeDialogProps = {
  onChangeAdded(change: CompositionChange | null): void;
}

function AddChangeDialog(props: AddChangeDialogProps) {
  const { onChangeAdded } = props;
  const instances = useComposerStore((state) => state.instances);
  const rolls = usePianoRollStore((state) => state.rolls);
  const instIds = Object.keys(rolls);
  const [selectedInst, setSelectedInst] = useState('');
  const [selectedVar, setSelectedVar] = useState('');
  const [selectedType, setSelectedType] = useState<'play' | 'stop'>('play');

  const [finalInst, finalVar] = finalInstVar(rolls, selectedInst, selectedVar);

  return (
    <div className={styles.addChangeDialog}>
      { finalInst &&
        <select value={finalInst} onChange={(e) => setSelectedInst(e.target.value)}>
          {instIds.map((id) => (
            <option
              key={id}
              value={id}
            >
              {instances[id].name}
            </option>
          ))}
        </select>
      }
      <div>
        <div className={styles.choice}>
          <input type="radio" name="ChangeTypeChoice" value="play"
            checked={selectedType === 'play'}
            onChange={() => setSelectedType('play')}
          />
          Play
          <select value={finalVar} onChange={(e) => {
            console.log('Setting variation', e.target.value);
            setSelectedVar(e.target.value);
          }}>
            { Object.keys(rolls[finalInst]).map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.choice}>
          <input type="radio" name="ChangeTypeChoice" value="stop"
            checked={selectedType === 'stop'}
            onChange={() => setSelectedType('stop')}
          />Stop
        </div>
      </div>
      <div className={styles.buttons}>
        <button
          disabled={!finalInst || selectedType !== 'stop' && !finalVar}
          onClick={() => onChangeAdded(
            selectedType === 'play'
              ? { type: 'play', instance: finalInst, variation: finalVar }
              : { type: 'stop', instance: finalInst }
          )}
        >OK</button>
        <button onClick={() => onChangeAdded(null)}>Cancel</button>
      </div>
    </div>
  );
}

type StepChangeProps = {
  stepIdx: number;
  changeIdx: number;
}

function StepChange(props: StepChangeProps) {
  const { stepIdx, changeIdx } = props;
  const change = usePianoRollStore((state) => state.composition.steps[stepIdx].changes[changeIdx]);
  const instances = useComposerStore((state) => state.instances);
  const removeChange = usePianoRollStore((state) => state.removeCompositionStepChange);
  return (
    <div className={styles.change}>
      <div>
        {
          change.type === 'play'
            ? `Play ${instances[change.instance].name} | ${change.variation}`
            : `Stop ${instances[change.instance].name}`
        }
      </div>
      <CloseButton onClick={() => removeChange(stepIdx, changeIdx)}/>
    </div>
  );
}
