import { ChangeEvent, useEffect, useId, useState } from 'react'
import { useComposerStore } from './state';
import { usePianoRollStore } from './piano-roll-store';
import { IntegerInput } from './integer-input';
import { Message } from './modal';
import { getInstr } from './instruments-db';

export function VariationsPanel() {
  const instances = useComposerStore((state) => state.instances);

  const activeInstanceId = usePianoRollStore((state) => state.activeInstanceId);
  const setActiveInstanceId = usePianoRollStore((state) => state.setActiveInstanceId);

  const activeVariation = usePianoRollStore((state) => state.activeVariation);
  const setActiveVariation = usePianoRollStore((state) => state.setActiveVariation);


  const [addingVar, setAddingVar] = useState(false);
  const [displayError, setDisplayError] = useState('');
  const rolls = usePianoRollStore((state) => state.rolls);
  const addVariation = usePianoRollStore((state) => state.addVariation);

  const instanceItems = Object.values(instances)
    .filter(({ instr }) => !getInstr(instr).alwaysOn)
    .map(({ id, name }) => ({ key: id, value: name }));

  useEffect(() => {
    if (!activeInstanceId && instanceItems.length) {
      setActiveInstanceId(instanceItems[0].value);
    }
  }, []);

  function handleInstChange(instId: string) {
    setActiveInstanceId(instId);
  }

  function handleVarChange(val: string) {
    setActiveVariation(val);
  }

  function handleAddVariationDone(res: AddVariationResult) {
    setAddingVar(false);
    if (res.result === 'ok') {
      const { name, bars } = res;
      if (!name) {
        setDisplayError(`Variation name is empty`);
      } else if (rolls[activeInstanceId]?.[name]) {
        setDisplayError(`Variation '${name}' already exists for the instance '${instances[activeInstanceId].name}'`);
      } else {
        addVariation(activeInstanceId, name, bars);
        setActiveVariation(name);
      }
    }
  }

  const variationItems = Object.keys(rolls[activeInstanceId] ?? {})
    .map((name) => ({ key: name, value: name }));

  return (
    <div className="flex flex-col gap-2 p-2
      [&_label,&_select,&_button,&_input]:block
      [&_select,&_button,&_input]:w-full
      "
    >
      { instanceItems.length > 0
        ? <Select
          label="Instance:"
          value={activeInstanceId}
          items={instanceItems}
          onChange={handleInstChange}
        />
        : "No suitable instance"
      }

      { variationItems.length > 0 &&
        <Select
          label="Variation:"
          value={activeVariation}
          items={variationItems}
          onChange={handleVarChange}
        />
      }

      { addingVar &&
        <AddVariation onDone={handleAddVariationDone}/>
      }
      { displayError &&
        <Message message={displayError} close={() => setDisplayError('')}/>
      }
      { activeInstanceId && activeVariation && !addingVar &&
        <VariationDisplay
          instanceId={activeInstanceId}
          variation={activeVariation}
          onVariationRemoved={() => setActiveVariation('')}
        />
      }
      { activeInstanceId && !addingVar &&
        <button className="mt-8" onClick={() => setAddingVar(true)}>Add variation</button>
      }
    </div>
  );
}

type VariationDisplayProps = {
  instanceId: string;
  variation: string;
  onVariationRemoved: () => void;
};

function VariationDisplay(props: VariationDisplayProps) {
  const { instanceId, variation, onVariationRemoved } = props;
  const id = useId();
  const bars = usePianoRollStore((state) => state.rolls[instanceId][variation].bars);
  const setBars = usePianoRollStore((state) => state.setBars);
  const removeVariation = usePianoRollStore((state) => state.removeVariation);

  function handleClick() {
    removeVariation(instanceId, variation);
    onVariationRemoved();
  }

  return (
    <div className="flex flex-col gap-2">
      <div>
        <label htmlFor={id}>Bars:</label>
        <IntegerInput
          id={id}
          min={1}
          max={32}
          dflt={bars}
          onChange={(val) => setBars(instanceId, variation, val)}
        />
      </div>
      <div>
        <button onClick={handleClick}>Remove</button>
      </div>
    </div>
  );
}


type AddVariationResult =
  { result: 'ok', name: string, bars: number}
  | { result: 'cancelled' };

type AddVariationProps = {
  onDone: (res: AddVariationResult) => void;
}

function AddVariation(props: AddVariationProps) {
  const { onDone } = props;
  const id = useId();
  const nameId = `name-${id}`;
  const barsId = `bars-${id}`;

  const [name, setName] = useState('');
  const [bars, setBars] = useState(1);

  function handleNameChange(e: ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    if (val.match(/^([a-zA-Z][a-zA-Z0-9]*)?$/)) {
      setName(val);
    }
  }

  function handleBarsChange(val: number) {
    setBars(val);
  }

  return (
    <div>
      <label htmlFor={nameId}>Name:</label>
      <input id={nameId} type="text" onChange={handleNameChange} size={1}/>

      <label htmlFor={barsId}>Bars:</label>
      <IntegerInput
        id={barsId}
        min={1}
        max={32}
        dflt={bars}
        onChange={handleBarsChange}
      />
      <div className="flex gap-2 mt-2">
        <button onClick={() => onDone({ result: 'ok', name, bars })}>Done</button>
        <button onClick={() => onDone({ result: 'cancelled' })}>Cancel</button>
      </div>
    </div>
  );
}

type SelectProps = {
  label: string;
  value: string;
  items?: {key: string; value: string;}[];
  onChange?: (val: string) => void;
};

function Select(props: SelectProps) {
  const id = useId();
  const { value, items = [], onChange, label } = props;
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange?.(e.target.value)}>
        <option value="" disabled hidden></option>
        {items.map(({ key, value }) => (
          <option value={key} key={key}>
            {value}
          </option>
        ))}
      </select>
    </div>
  )
}

