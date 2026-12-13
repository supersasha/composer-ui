'use client'

import { Instruments } from './instruments';
import { Scheme } from './scheme';
import { DragDropProvider } from '@dnd-kit/react';
import { useComposerStore } from './state';
import { WebSocketProvider } from './websocket-provider';
import { CSoundStatus } from './csound-status';
import { StartButton } from './start-button';
import { MidiSelect } from './midi-select';
import { InstanceProperties } from './instance-props';

export function SynthBuilder() {
  const dropped = useComposerStore((state) => state.instances);
  const dropInstance = useComposerStore((state) => state.dropInstance);
  const selectedInstance = useComposerStore((state) => state.selectedInstance);
  return (
    <WebSocketProvider>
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
        <>
          <header className="flex gap-4 row-2 col-span-full p-2 bg-[#8eba8c] border-b-4 border-b-[#543]">
            <StartButton/>
            <MidiSelect id="MidiSelect"/>
            <CSoundStatus/>
          </header>
          <aside className="row-3 col-1 bg-[#e5d0a8]">
            <Instruments />
          </aside>
          <main className="row-3 col-2 w-full h-full">
            <Scheme id="scheme" dropped={dropped}/>
          </main>
          <aside className="row-3 col-3 bg-[#345] p-2">
            {selectedInstance ? <InstanceProperties id={selectedInstance}/> : undefined}
          </aside>
        </>
      </DragDropProvider>
    </WebSocketProvider>
  );
}
