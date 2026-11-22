import { useComposerStore } from "./state";

export function StartButton() {
  const status = useComposerStore((state) => state.csoundStatus);
  let text = `...${status}...`;
  if (status === 'running') {
    text = 'Stop';
  } else if (status === 'stopped') {
    text = 'Start';
  }
  return (
    <button disabled={status !== 'stopped' && status !== 'running'}>
      {text}
    </button>
  );
}
