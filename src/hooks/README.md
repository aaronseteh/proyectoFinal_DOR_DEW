# Hooks fundamentales de React — Guía práctica y análisis

Este proyecto educativo demuestra los **4 hooks fundamentales** de React que todo programador web debe dominar.

---

## Los 4 Hooks Principales

### 1. useState — Gestionar estado local
**¿Qué es?**  
Permite guardar datos en un componente y actualizarlos cuando cambian. Es el hook más básico.

**Sintaxis**:
```tsx
const [valor, setValor] = useState(valorInicial);
```

**Ejemplo**:
```tsx
const [count, setCount] = useState(0);
setCount(count + 1);  // suma 1
setCount(prev => prev + 1);  // mejor: usa el anterior
```

**En este proyecto**:
- `src/App.tsx`: guarda la página actual (`page`), los filtros de ordenamiento (`sortBy`, `sortDir`) y la lista de productos (`products`).
- `src/context/CartContext.tsx`: guarda los items del carrito (`items`).

**Lo que debes aprender**:
- Cómo inicializar: `useState(0)`, `useState([])`, `useState(false)`.
- Cómo actualizar: usando `setValor(nuevoValor)` o la forma funcional `setValor(prev => ...)`.
- Cuándo usar: cuando un componente necesita recordar datos que cambian.

**Ejercicio**: crea un contador simple que se incrementa/decrementa con botones.

---

### 2. useMemo — Optimizar rendimiento
**¿Qué es?**  
Memoriza el resultado de un cálculo caro para no repetirlo si sus dependencias no cambian. Mejora el rendimiento.

**Sintaxis**:
```tsx
const resultado = useMemo(() => {
  // cálculo costoso aquí
  return resultadoDelCalculo;
}, [dependencias]);
```

**Ejemplo**:
```tsx
const sorted = useMemo(() => {
  console.log("Ordenando...");  // se ejecuta UNA sola vez si sortBy no cambia
  return [...products].sort((a, b) => {
    if (sortBy === 'price') return a.price - b.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });
}, [products, sortBy]);  // solo recalcula si products o sortBy cambian
```

**En este proyecto**:
- `src/App.tsx` línea ~119: ordena los productos solo cuando `products`, `sortBy` o `sortDir` cambian.
- `src/context/CartContext.tsx` líneas ~45-46: calcula el total de items y el precio total del carrito.

**Lo que debes aprender**:
- Cuándo usarlo: cálculos costosos (ordenar listas grandes, mapeos, reducciones complejas).
- Cuándo NO usarlo: si el cálculo es barato, `useMemo` añade complejidad sin beneficio.
- Las dependencias son cruciales: si olvidas una dependencia, el cálculo no se actualiza cuando debería.

**Ejercicio**: crea una lista con 500 productos, ordénala sin `useMemo` y luego con `useMemo`. Abre DevTools y observa cuándo se ejecuta el ordenamiento.

---

### 3. useContext / createContext — Compartir estado global
**¿Qué es?**  
Permite crear un "contexto" (almacén de datos) que cualquier componente puede leer sin pasar props por todos los niveles (esto se llama "prop drilling").

**Sintaxis**:
```tsx
// 1. Crear contexto
const MiContexto = createContext(null);

// 2. Crear proveedor (Provider)
function MiProvider({ children }) {
  const [datos, setDatos] = useState(...);
  return <MiContexto.Provider value={{ datos, setDatos }}>
    {children}
  </MiContexto.Provider>;
}

// 3. Consumir contexto (hook personalizado)
function useMi() {
  const ctx = useContext(MiContexto);
  if (!ctx) throw new Error("Debe usarse dentro de <MiProvider>");
  return ctx;
}
```

**Ejemplo en este proyecto** (`src/context/CartContext.tsx`):
```tsx
// Crear contexto
const CartCtx = createContext<CartCtx | null>(null);

// Proveedor
export function CartProvider({ children }) {
  const [items, setItems] = useState<CartItem[]>(...);
  // ... lógica del carrito ...
  return <CartCtx.Provider value={{ items, add, inc, dec, remove, clear, count, total }}>
    {children}
  </CartCtx.Provider>;
}

// Hook para consumir
export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}
```

**En este proyecto**:
- `src/context/CartContext.tsx`: define el contexto del carrito y lo expone via `useCart()`.
- Cualquier componente (Catálogo, Carrito, Header, etc.) accede al carrito con `const { items, add } = useCart()` sin pasar props.

**Lo que debes aprender**:
- Cómo evitar "prop drilling" (pasar props por 5 niveles de componentes).
- Ventajas: código más limpio, fácil compartir estado global.
- Limitaciones: si el valor del contexto cambia mucho, puede provocar muchos re-renders innecesarios.
- Alternativas: Redux, Zustand (para apps grandes), pero `useContext` es suficiente para proyectos pequeños/medianos.

**Ejercicio**: crea un nuevo contexto `ThemeContext` para temas claro/oscuro y úsalo en Header, Footer y Main. Accede al tema desde cualquier componente con `useTheme()`.

---

### 4. useEffect — Efectos secundarios
**¿Qué es?**  
Ejecuta código **después** de que React renderiza (para operaciones asíncronas, suscripciones, guardado en localStorage, etc.).

**Sintaxis**:
```tsx
useEffect(() => {
  // código que se ejecuta después del render
  console.log("Componente montado o alguna dependencia cambió");
  
  return () => {
    // limpieza (opcional): se ejecuta antes de desmontar o antes de la siguiente ejecución
    console.log("Limpieza");
  };
}, [dependencias]); // array de dependencias
```

**Ejemplo**:
```tsx
useEffect(() => {
  // Guardar carrito en localStorage cada vez que items cambia
  localStorage.setItem('cart:v1', JSON.stringify(items));
}, [items]);  // solo se ejecuta cuando items cambia
```

**En este proyecto**:
- `src/context/CartContext.tsx` líneas ~27-31: guarda el carrito en `localStorage` cada vez que `items` cambia. Si recargas la página, el carrito se recupera.
- `src/App.tsx` líneas ~33-48: maneja la navegación (enrutador) con `useEffect` para escuchar cambios de URL.

**Lo que debes aprender**:
- **Cuándo se ejecuta**:
  - Sin dependencias `[]`: se ejecuta 1 sola vez al montar el componente.
  - Con dependencias `[a, b]`: se ejecuta cuando `a` o `b` cambian.
  - Sin array: se ejecuta después de CADA render (cuidado: puede ser infinito).
- **Limpieza (cleanup)**: si el efecto crea timers, suscripciones o listeners, devuelve una función de limpieza.
- **Evitar loops infinitos**: asegúrate de que las dependencias sean correctas.

**Ejemplo de cleanup**:
```tsx
useEffect(() => {
  const id = setInterval(() => console.log('tick'), 1000);
  return () => clearInterval(id);  // limpia el intervalo al desmontar
}, []);
```

**Ejercicio**: añade un `useEffect` que guarde el estado de la página actual en `localStorage` y lo recupere al recargar.

---

## Cómo aprender estos hooks en el proyecto

### Paso 1: Lee el código
1. Abre `src/App.tsx` → verás `useState`, `useMemo`, `useEffect` en acción.
2. Abre `src/context/CartContext.tsx` → verás cómo combinar los 4 hooks.
3. Abre cualquier página (`Catalogo.tsx`, `Carrito.tsx`, etc.) → verás cómo consumir el contexto con `useCart()`.

### Paso 2: Experimenta
- Añade `console.log` dentro de `useMemo` y observa cuándo se ejecuta.
- Comenta la línea `localStorage.setItem` en `useEffect` y recarga → el carrito se pierde.
- Cambia las dependencias `[items]` a `[]` o `[sortBy]` y observa comportamientos raros.

### Paso 3: Practica los ejercicios
Cada hook tiene un ejercicio. Complétalo y haz commit al repo.

---

## Comparativa rápida
| Hook | Para qué | Dónde |
|---|---|---|
| **useState** | Guardar datos que cambian | Componentes, contextos |
| **useMemo** | Evitar cálculos repetidos | Operaciones costosas (ordenar, filtrar) |
| **useContext** | Compartir estado sin props | Almacenar datos globales (carrito, tema, usuario) |
| **useEffect** | Efectos secundarios (APIs, localStorage) | Sincronización, limpieza, suscripciones |

---



"