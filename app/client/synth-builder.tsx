'use client'

import styles from './synth-builder.module.css';
import { Instruments } from './instruments';
import { Scheme } from './scheme';
import { DragDropProvider } from '@dnd-kit/react';
import { useComposerStore } from './state';
import { Knob } from './knob';

export function SynthBuilder() {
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
          }
        }
      }}
    >
      <div className={styles.container}>
        <aside className={styles.left}>
          <Instruments />
        </aside>
        <Scheme id="scheme" dropped={dropped}/>
        <aside className={styles.right}>
          <Knob/>
        </aside>
      </div>
    </DragDropProvider>
  );
}
