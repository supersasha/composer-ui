import { useDraggable } from '@dnd-kit/react';
import { InstanceState, useComposerStore } from './state';
import { useEffect, useRef } from 'react';
import { PortIn } from './port-in';
import { PortOut } from './port-out';
import { CloseButton } from './close-button';
import { getInstr } from './instruments-db';
import { cn } from './utils';

export function Instance({ id, name, x, y }: InstanceState) {
  const { ref } = useDraggable({ id });
  const inPortRef = useRef<HTMLDivElement>(null);
  const outPortRef = useRef<HTMLDivElement>(null);
  const setPortCoords = useComposerStore((state) => state.setPortCoords);
  const removeInstance = useComposerStore((state) => state.removeInstance);
  const setSelectedInstance = useComposerStore((state) => state.setSelectedInstance);
  const isSelected = useComposerStore((state) => state.selectedInstance === id);
  const instr = useComposerStore((state) => getInstr(state.instances[id].instr));

  if (!instr) {
    return null;
  }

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

  return (
    <div
      className={cn(
        'absolute block w-24 cursor-pointer',
        '[user-select:none] text-center',
        'bg-[goldenrod] text-[beige]',
        {
          'bg-[#eb2] text-[#555]': isSelected
        }
      )}
      style={{ left: x, top: y }}
      ref={ref}
      onClick={handleClick}
    >
      <div className="grid grid-cols-[1fr_auto_1fr] items-center">
        <CloseButton className="col-start-3 justify-self-end" onClick={() => removeInstance(id)}/>
        {hasAudioInputs && <PortIn ref={inPortRef} instanceId={id}/>}
      </div>
      <div>{name}</div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center">
        {hasAudioOutputs && <PortOut ref={outPortRef} instanceId={id}/>}
      </div>
    </div>
  );
}
