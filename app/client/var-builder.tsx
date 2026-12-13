import { useState } from 'react';
import { Composition } from './composition';
import { LoadSaveDialog } from './load-save-dialog';
import { PianoRoll } from './piano-roll';
import { StartButton } from './start-button';
import { Tempo } from './tempo';
import { TrackZoom } from './track-zoom';
import { VariationsPanel } from './var-panel';
import { useComposerStore } from './state';
import { usePianoRollStore } from './piano-roll-store';

export function VariationsBuilder() {
  const [comps, setComps] = useState<string[] | null>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(false);
  const composer = useComposerStore((state) => state);
  const pianoRoll = usePianoRollStore((state) => state);

  async function loadComps() {
    const resp = await fetch('/server/api/compositions');
    const json: { names: string[]; } = await resp.json();
    setComps(json.names);
  }

  async function handleSave() {
    setSaving(true);
    await loadComps();
  }

  async function handleLoad() {
    setLoading(true);
    await loadComps();
  }

  async function handleReadyToSave(name: string | null) {
    setComps(null);
    setSaving(false);
    if (!name) {
      return;
    }
    const body = JSON.stringify({ composer, pianoRoll }, null, 2);
    await fetch(`/server/api/composition/${name}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body
    });
  }

  async function handleReadyToLoad(name: string | null) {
    setComps(null);
    setLoading(false);
    if (!name) {
      return;
    }
    const resp = await fetch(`/server/api/composition/${name}`);
    const json = await resp.json();
    useComposerStore.setState({ ...json.composer, csoundStatus: composer.csoundStatus });
    usePianoRollStore.setState(json.pianoRoll);
  }

  return (
    <>
      <header className="flex gap-4 row-2 col-span-full p-2 bg-[#8eba8c] border-b-4 border-b-[#543]">
        <StartButton/>
        <Tempo/>
        <TrackZoom/>
        <button onClick={handleSave}>Save</button>
        <button onClick={handleLoad}>Load</button>
        { saving && comps &&
          <LoadSaveDialog
            mode="save"
            choices={comps}
            onDone={(val) => handleReadyToSave(val)}
          ></LoadSaveDialog>}
        { loading && comps &&
          <LoadSaveDialog
            mode="load"
            choices={comps}
            onDone={(val) => handleReadyToLoad(val)}
          ></LoadSaveDialog>}
      </header>
      {
          /*
.header {
  display: flex;
  grid-row: header;
  grid-column: left / span 3;
  padding: 0.5em 0.5em;
  background-color: #8eba8c;
  border-bottom: 4px solid #543;
}

.header > * + * {
  margin-left: 1em;
}

.left {
  grid-row: main;
  grid-column: left;
  background-color: #e5d0a8;
}

.right {
  grid-row: main;
  grid-column: right;
  background-color: #345;
  padding: 0.5em;
}

.main {
  grid-row: main;
  grid-column: main;
  width: 100%;
  height: 100%;
}
        */
      }
      <aside className="row-3 col-1 bg-[#e5d0a8]">
        <VariationsPanel/>
      </aside>
      <main className="row-3 col-2 w-full h-full">
        <PianoRoll/>
      </main>
      <aside className="row-3 col-3 bg-[#345] p-2">
        <Composition/>
      </aside>
    </>
  );
}
