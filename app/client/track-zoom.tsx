import styles from './track-zoom.module.css';

import { usePianoRollStore } from "./piano-roll-store";

export function TrackZoom() {
  const zoom = usePianoRollStore((state) => state.zoom);
  return (
    <div className={styles.trackZoom}>
      <button onClick={() => zoom(-1)}>&minus;</button>
      Zoom
      <button onClick={() => zoom(1)}>+</button>
    </div>
  );
}
