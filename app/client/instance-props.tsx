import { Knob } from './knob';
import { useComposerStore } from './state';
import styles from './instance-props.module.css';
import { wsClient } from './ws-client';

export type InstancePropertiesProps = {
  id: string;
}

export function InstanceProperties(props: InstancePropertiesProps) {
  const { id } = props;
  const overrides = useComposerStore((state) => state.overrides[id]);
  const setOverride = useComposerStore((state) => state.setOverride);
  const instr = useComposerStore((state) => state.instruments[state.instances[id].instr]);
  const inst = useComposerStore((state) => state.instances[id].name);
  const inputs = Object.entries(instr.inputs)
                      .filter(([_, v]) => v.rate !== 'a');
  return (
    <ul className={styles.knobsContainer}>
      {inputs.map(([k, v]) => (
        <li key={k} className={styles.knob}>
          <Knob
            caption={`${k} [${v.rate}]`}
            min={v.min ?? 0}
            max={v.max ?? 1}
            val={overrides?.[k] ?? v.init}
            onChange={(val) => {
              setOverride(id, k, val);
              wsClient.send('knob.valueChanged', { inst, name: k, val});
            }}
          >
          </Knob>
        </li>
      ))}
    </ul>
  );
}
