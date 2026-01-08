import { useCallback, useRef, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/Card";
import { useToggle, usePrevious, useDebounce, useLocalStorage, useFetch, useReducerFilter } from "../hooks";
import type { Product } from "../context/CartContext";

export default function HookExamples({ products }: { products: Product[] }) {
  const { on: isOpen, toggle } = useToggle(false);
  const [count, setCount] = useLocalStorage<number>("hooks:count", 0);
  const prevCount = usePrevious(count);

  const [q, setQ] = useState("");
  const deb = useDebounce(q, 400);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const focus = useCallback(() => inputRef.current?.focus(), []);

  const [url, setUrl] = useState<string | undefined>(undefined);
  const { data, loading, error } = useFetch<any>(url);

  const { tag, setTag } = useReducerFilter();

  const filtered = tag ? products.filter(p => p.tag?.toLowerCase().includes(tag.toLowerCase())) : products;

  return (
    <section className="space-y-4">
      <h3 className="text-lg font-semibold">Ejemplos prácticos de Hooks</h3>

      <Card>
        <CardHeader><CardTitle>useToggle + useRef</CardTitle></CardHeader>
        <CardContent className="flex items-center gap-3">
          <button className="rounded bg-slate-700 px-3 py-1" onClick={() => { toggle(); focus(); }}>
            {isOpen ? "Activo" : "Inactivo"}
          </button>
          <input ref={inputRef} value={q} onChange={e => setQ(e.target.value)} placeholder="Prueba focus" className="rounded bg-slate-800 px-2 py-1" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>useLocalStorage + usePrevious</CardTitle></CardHeader>
        <CardContent className="flex items-center gap-3">
          <button className="rounded bg-emerald-600 px-3 py-1" onClick={() => setCount((c: number) => c + 1)}>Incrementar</button>
          <div>Valor: <strong>{count}</strong> — Anterior: <em>{prevCount ?? "—"}</em></div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>useDebounce</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          <input value={q} onChange={e => setQ(e.target.value)} className="w-full rounded bg-slate-800 px-2 py-1" placeholder="Buscar (debounce)" />
          <div className="text-slate-400 text-sm">Valor en tiempo real: {q} — Debounced: {deb}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>useFetch</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          <div className="flex gap-2">
            <button className="rounded bg-slate-700 px-3 py-1" onClick={() => setUrl("https://jsonplaceholder.typicode.com/todos/1")}>Cargar ejemplo</button>
            <button className="rounded bg-slate-700 px-3 py-1" onClick={() => setUrl(undefined)}>Limpiar</button>
          </div>
          {loading && <div>Cargando...</div>}
          {error && <div className="text-red-400">Error: {error}</div>}
          {data && <pre className="text-xs max-h-40 overflow-auto">{JSON.stringify(data, null, 2)}</pre>}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>useReducer (filtro simple)</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          <div className="flex gap-2">
            <input placeholder="Filtrar por tag" onChange={e => setTag(e.target.value)} className="rounded bg-slate-800 px-2 py-1" />
            <button className="rounded bg-slate-700 px-3 py-1" onClick={() => setTag("")}>Reset</button>
          </div>
          <div className="text-sm text-slate-300">Mostrando {filtered.length} de {products.length}</div>
        </CardContent>
      </Card>
    </section>
  );
}
