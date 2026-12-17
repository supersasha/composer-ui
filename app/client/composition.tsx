import { useState } from 'react';
import { CloseButton } from './close-button';
import { CompositionChange, usePianoRollStore, Variation } from './piano-roll-store';
import { useComposerStore } from './state';
import { cn } from './utils';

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
    <div className="flex flex-col gap-2 overflow-y-auto h-full">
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
    <div className="bg-[#aba] border border-white">
      <div className="flex flex-row-reverse">
        <CloseButton onClick={() => removeStep(idx)}/>
      </div>
      <div className="p-2">
        <div className="flex">
          <div className="flex flex-col items-center">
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
          <div className="grid gap-2 px-4 w-full">
            {
              step.changes.map((_, chIdx) =>
                <StepChange stepIdx={idx} changeIdx={chIdx} key={chIdx}/>
              )
            }
          </div>
        </div>
        { !addingChange &&
          <div className="grid grid-cols-2 gap-2 mt-4">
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
    <div className="mt-4 flex flex-col gap-2">
      { finalInst &&
        <select className="w-full" value={finalInst} onChange={(e) => setSelectedInst(e.target.value)}>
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
        <div className="grid grid-cols-[auto_auto_1fr] gap-1">
          <input className="m-0" type="radio" name="ChangeTypeChoice" value="play"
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
        <div className="grid grid-cols-[auto_auto_1fr] gap-1">
          <input className="m-0" type="radio" name="ChangeTypeChoice" value="stop"
            checked={selectedType === 'stop'}
            onChange={() => setSelectedType('stop')}
          />Stop
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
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
    <div className="grid grid-cols-[auto_auto] gap-2 items-center bg-[#cdc] px-2">
      <StepChangeContent
        mode={change.type}
        instName={instances[change.instance].name}
        variation={change.type === 'play' ? change.variation : ''}
      />
      <CloseButton className="ml-auto" onClick={() => removeChange(stepIdx, changeIdx)}/>
    </div>
  );
}

type StepChangeContentProps = {
  mode: 'play' | 'stop';
  instName: string;
  variation: string;
};

function StepChangeContent(props: StepChangeContentProps) {
  const { mode, instName, variation } = props;
  return (
    <div className='text-xs flex gap-1 flex-wrap'>
      <div className={cn('bg-green-200', { 'bg-red-400': mode === 'stop'})}>{instName}</div>
      { variation ? <div>{variation}</div> : null }
    </div>
  );
}
