import { usePianoRollStore } from "./piano-roll-store";

export function TrackZoom() {
  const zoom = usePianoRollStore((state) => state.zoom);
  return (
    <div className="flex gap-2">
      <button onClick={() => zoom(-1)}>&minus;</button>
      Zoom
      <button onClick={() => zoom(1)}>+</button>
    </div>
  );
}
