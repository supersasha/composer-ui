import { useDraggable } from '@dnd-kit/react';
import styles from './instance.module.css';
import { InstanceState, useComposerStore } from './state';
import { useEffect, useRef } from 'react';
import { PortIn } from './port-in';
import { PortOut } from './port-out';

export function Instance({ id, name, x, y }: InstanceState) {
  const { ref } = useDraggable({ id });
  const inPortRef = useRef<HTMLDivElement>(null);
  const outPortRef = useRef<HTMLDivElement>(null);
  const setPortCoords = useComposerStore((state) => state.setPortCoords);
  const removeInstance = useComposerStore((state) => state.removeInstance);
  const setSelectedInstance = useComposerStore((state) => state.setSelectedInstance);
  const isSelected = useComposerStore((state) => state.selectedInstance === id);
  const instr = useComposerStore((state) => state.instruments[state.instances[id].instr]);
  const hasAudioInputs = instr.inputs.L && instr.inputs.R;
  const hasAudioOutputs = instr.outputs.L && instr.outputs.R;

  // На случай, если schemeCoords вычисляются позже (почему? ХЗ)
  const schemeCoords = useComposerStore((state) => state.schemeCoords);

  useEffect(() => {
    if (inPortRef.current) {
      const rect = inPortRef.current.getBoundingClientRect();
      setPortCoords(id, 'in', (rect.right + rect.left) / 2, (rect.bottom + rect.top) / 2);
    }
    if (outPortRef.current) {
      const rect = outPortRef.current.getBoundingClientRect();
      setPortCoords(id, 'out', (rect.right + rect.left) / 2, (rect.bottom + rect.top) / 2);
    }
  }, [x, y, schemeCoords]);

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    event.stopPropagation();
    setSelectedInstance(id);
  }

  const classes = [styles.instance];
  if (isSelected) {
    classes.push(styles.selected);
  }

  return (
    <div
      className={classes.join(' ')}
      style={{ left: x, top: y }}
      ref={ref}
      onClick={handleClick}
    >
      <div className={styles.close}>
        <svg width="100%" height="100%" onClick={(event) => {
          event.stopPropagation();
          removeInstance(id);
        }}>
          <line x1={2} y1={2} x2={10} y2={10}></line>
          <line x1={10} y1={2} x2={2} y2={10}></line>
        </svg>
      </div>
      <div className={styles.ports}>
        {hasAudioInputs && <PortIn ref={inPortRef} instanceId={id}/>}
      </div>
      <div className={styles.title}>{name}</div>
      <div className={styles.ports}>
        {hasAudioOutputs && <PortOut ref={outPortRef} instanceId={id}/>}
      </div>
    </div>
  );
}
