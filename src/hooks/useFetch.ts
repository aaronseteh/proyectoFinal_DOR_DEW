import { useEffect, useState } from "react";

type State<T> = { data?: T; loading: boolean; error?: string };

export default function useFetch<T = any>(url?: string) {
  const [state, setState] = useState<State<T>>({ loading: false });

  useEffect(() => {
    if (!url) return;
    let cancelled = false;
    setState({ loading: true });
    fetch(url)
      .then(res => res.json())
      .then(data => { if (!cancelled) setState({ data, loading: false }); })
      .catch(err => { if (!cancelled) setState({ error: String(err), loading: false }); });
    return () => { cancelled = true; };
  }, [url]);

  return state;
}
