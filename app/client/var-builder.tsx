import { Composition } from './composition';
import { PianoRoll } from './piano-roll';
import styles from './screen.module.css';
import { StartButton } from './start-button';
import { Tempo } from './tempo';
import { TrackZoom } from './track-zoom';
import { VariationsPanel } from './var-panel';

export function VariationsBuilder() {
  return (
    <>
      <header className={styles.header}>
        <StartButton/>
        <Tempo/>
        <TrackZoom/>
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
