import styles from './load-save-dialog.module.css';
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
      <div className={styles.container}>
        <div>
          <CloseButton className={styles.close} onClick={() => onDone?.(null)}/>
        </div>
        { mode === 'save' && (
          <div>
            <label htmlFor={id}>Select name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value) }/>
            <div>
              Already exist:
            </div>
          </div>
        ) }
        <select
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
        <button onClick={() => onDone?.(null)}>Cancel</button>
      </div>
    </Modal>
  );
}
