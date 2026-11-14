'use client'

import styles from './synth-builder.module.css';
import { Instruments } from './instruments';
import { Scheme } from './scheme';
import { DragDropProvider } from '@dnd-kit/react';
import { useState } from 'react';

export function SynthBuilder() {
  const [dropped, setDropped] = useState<[string, number, number][]>([]);
  return (
    <DragDropProvider
      onDragEnd={(event) => {
        console.log('Dropped', event);
        if (event.canceled) {
          return;
        }
        const { target, source, position } = event.operation;

        const targetElem = target?.element;

        if (targetElem && position.current) {
          const rect = targetElem.getBoundingClientRect();

          // Координаты курсора относительно левого верхнего угла droppable
          const relativeX = position.current.x - rect.left;
          const relativeY = position.current.y - rect.top;
          if (target?.id === 'scheme') {
            setDropped([...dropped, [source?.id as string, relativeX, relativeY]]);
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
