'use client'

import styles from './synth-builder.module.css';
import { Instruments } from './instruments';
import { Scheme } from './scheme';
import { DragDropProvider } from '@dnd-kit/react';
//import { useState } from 'react';
//import { InstanceState } from './instance';
import { useComposerStore } from './state';

export function SynthBuilder() {
  //const [dropped, setDropped] = useState<InstanceState[]>([]);
  const dropped = useComposerStore((state) => state.instances);
  const dropInstance = useComposerStore((state) => state.dropInstance);
  return (
    <DragDropProvider
      onDragEnd={(event) => {
        if (event.canceled) {
          return;
        }
        const { target, source, position } = event.operation;

        const targetElem = target?.element;
        const sourceElem = source?.element;

        if (targetElem && sourceElem && position.current) {
          const targetRect = targetElem.getBoundingClientRect();
          const sourceRect = sourceElem.getBoundingClientRect();

          // Координаты курсора относительно левого верхнего угла droppable
          const relativeX = sourceRect.left - targetRect.left;
          const relativeY = sourceRect.top - targetRect.top;
          if (target.id === 'scheme') {
            dropInstance(source.id as string, relativeX, relativeY);
            //const newDropped = calcNewDropped(dropped, source.id as string, relativeX, relativeY);
            //setDropped(newDropped);
          }
        }
      }}
    >
      <div className={styles.container}>
        <aside className={styles.left}>
          <Instruments />
        </aside>
        <main className={styles.main}>
          <Scheme id="scheme" dropped={dropped}/>
        </main>
        <aside className={styles.right}>3</aside>
      </div>
    </DragDropProvider>
  );
}

/*
function calcNewDropped(oldDroppedList: InstanceState[], srcId: string, x: number, y: number): InstanceState[] {
  const idx = oldDroppedList.findIndex(({ id }) => id === srcId);
  if (idx === -1) {
    const newItem = {
      instr: srcId,
      id: instanceId(srcId, oldDroppedList),
      x, y,
    };
    return [...oldDroppedList, newItem];
  }
  const newItem = { ...oldDroppedList[idx], x, y };
  return [...oldDroppedList.filter(({ id }) => id !== srcId), newItem];
}

function instanceId(srcId: string, oldDroppedList: InstanceState[]): string {
  const cnt = oldDroppedList.reduce((acc, el) =>
    el.instr === srcId ? acc + 1 : acc, 0);
  return `${srcId}-inst-${cnt+1}`;
}
*/
