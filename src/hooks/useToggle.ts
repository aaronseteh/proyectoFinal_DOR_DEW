import { useCallback, useState } from "react";

export default function useToggle(initial = false) {
  const [on, setOn] = useState<boolean>(initial);
  const toggle = useCallback((v?: boolean) => setOn(prev => (typeof v === "boolean" ? v : !prev)), []);
  return { on, toggle, setOn } as const;
}
