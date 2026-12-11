'use client'

import React from 'react';
import { useComposerStore } from './state';

export function ConnectionsLayer() {
  const startedConnection = useComposerStore((state) => state.startedConnection);
  const connections = useComposerStore((state) => state.connections);
  const instances = useComposerStore((state) => state.instances);
  const removeConnection = useComposerStore((state) => state.removeConnection);

  const baseClassNames = [
    'stroke-4',
    'stroke-[#158]/50',
    '[stroke-linecap:round]',
  ];

  const lines: React.JSX.Element[] = [];
  for (const conn of connections) {
    const p1 = instances[conn.from].ports.out.coords;
    const p2 = instances[conn.to].ports.in.coords;
    const classNames = [
      ...baseClassNames,
      'hover:stroke-6',
      'hover:stroke-[lightcoral]',
      startedConnection?.pointer
        ? 'pointer-events-none'
        : 'pointer-events-auto',
    ];
    lines.push((
      <line
        key={`conn-${conn.from}-${conn.to}`}
        className={classNames.join(' ')}
        x1={p1?.x} y1={p1?.y}
        x2={p2?.x} y2={p2?.y}
        onClick={(e) => {
          if (e.ctrlKey) {
            removeConnection(conn.from, conn.to);
          }
        }}
      />
    ));
  }

  if (startedConnection?.pointer) {
    const pointerCoords = startedConnection.pointer;
    const outPortCoords = instances[startedConnection.instanceId].ports.out.coords;
    if (outPortCoords) {
      lines.push((
        <line key="started-connection"
          className={baseClassNames.join(' ')}
          x1={outPortCoords.x} y1={outPortCoords.y}
          x2={pointerCoords.x} y2={pointerCoords.y}
        />
      ));
    }
  }
  return (
    <svg className="block absolute inset-0 pointer-events-none" width="100%" height="100%">
      {lines}
    </svg>
  );
}
