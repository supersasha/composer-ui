import { useEffect, useId, useState } from 'react';
import { Modal } from './modal';
import { CloseButton } from './close-button';

type Mode = 'load' | 'save';

type LoadSaveDialogProps = {
  mode: Mode;
  choices: string[];
  onDone?(val: string | null): void;
}

export function LoadSaveDialog(props: LoadSaveDialogProps) {
  const id = useId();
  const { mode, choices, onDone } = props;
  const [name, setName] = useState('');
  const [value, setValue] = useState('');

  useEffect(() => {
    setName('');
    setValue('')
  }, []);

  return (
    <Modal>
      <div className="min-w-80 [&>*+*]:mt-2">
        <div>
          <CloseButton className="ml-auto [&_svg_line]:stroke-black" onClick={() => onDone?.(null)}/>
        </div>
        { mode === 'save' && (
          <div>
            <div className="grid grid-cols-[auto_1fr] gap-2">
              <label htmlFor={id}>Select name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value) }/>
            </div>
            <div>
              Already exist:
            </div>
          </div>
        ) }
        <select
          className="block w-full"
          value={ name === value ? value : '' }
          onChange={(e) => {
            setName(e.target.value);
            setValue(e.target.value);
          }}
          size={10}
        >
          <option value='' key='' disabled hidden></option>
          {choices.map((v) => <option value={v} key={v}>{v}</option>)}
        </select>
        <button onClick={() => onDone?.(name)} disabled={!name}>OK</button>
        <button className="ml-2" onClick={() => onDone?.(null)}>Cancel</button>
      </div>
    </Modal>
  );
}
