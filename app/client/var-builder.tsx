import { useState } from 'react';
import { Composition } from './composition';
import { LoadSaveDialog } from './load-save-dialog';
import { PianoRoll } from './piano-roll';
import styles from './screen.module.css';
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
      <header className={styles.header}>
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
      <aside className={styles.left}>
        <VariationsPanel/>
      </aside>
      <main className={styles.main}>
        <PianoRoll/>
      </main>
      <aside className={styles.right}>
        <Composition/>
      </aside>
    </>
  );
}
