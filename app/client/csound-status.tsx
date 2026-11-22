import { useEffect, useState } from "react";
import { wsClient } from "./ws-client";
import { useComposerStore } from "./state";

export function CSoundStatus() {
  const status = useComposerStore((state) => state.csoundStatus);

  return <div>{status}</div>;
}
