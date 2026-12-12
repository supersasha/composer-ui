'use client';

import { useDraggable } from '@dnd-kit/react';
import { getInstruments } from './instruments-db';
import { useComposerStore } from './state';

export function Instruments() {
  const ready = useComposerStore((state) => state.instrumentsReady);
  if (!ready) {
    return null;
  }
  const instruments = getInstruments();
  const instrNames = Object.values(instruments).map((instr) => instr.name);
  const instrComps = instrNames.map(
    (instr) => (<Instrument name={instr} key={instr}/>)
  );
  return (
    <ul className="px-2 py-0 m-0">
      {instrComps}
    </ul>
  );
}
//#46a
export function Instrument(props: { name: string; }) {
  const { name } = props;
  const { ref } = useDraggable({ id: name });
  return (
    <li className="block py-1 px-2 bg-[#46a] text-white
      cursor-pointer overflow-hidden [user-select:none] mt-1"
      ref={ref}
    >
      {name}
    </li>
  );
}
