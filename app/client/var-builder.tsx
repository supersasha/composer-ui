import { Composition } from './composition';
import { PianoRoll } from './piano-roll';
import styles from './screen.module.css';
import { StartButton } from './start-button';
import { VariationsPanel } from './var-panel';

export function VariationsBuilder() {
  return (
    <>
      <header className={styles.header}>
        <StartButton/>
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
