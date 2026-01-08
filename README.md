# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

---

# Proyecto: Implementación práctica y análisis funcional de los hooks fundamentales de React

Repositorio educativo: https://github.com/aaronseteh/proyectoFinal

Proyecto de ejemplo para aprender y analizar los hooks fundamentales de React aplicados a una web de gestión hotelera.

Contenido clave:
- Carpetas: `src/components`, `src/context`, `src/hooks`, `src/pages`.
- Documentación de hooks: `src/hooks/README.md` (objetivos docentes y guía de uso).
- Reflexión del estudiante: [`CONCLUSION.md`](CONCLUSION.md) (reflexión honesta sobre aprendizajes y limitaciones).
- Referencias bibliográficas: [`REFERENCIAS_BIBLIOGRAFICAS.md`](REFERENCIAS_BIBLIOGRAFICAS.md) (recursos para profundizar).

Cómo ejecutar el proyecto localmente:

```bash
npm install
npm run dev
```

Abre http://localhost:5173/ tras ejecutar `npm run dev`.

---

## ✅ Los 4 Hooks principales — APLICADOS en este proyecto

### 1. **useState** — Gestionar datos locales de componentes
| Dónde está | Qué hace |
|---|---|
| `src/App.tsx` | Guarda la página actual (`page`), los filtros de ordenamiento (`sortBy`, `sortDir`) y la lista de productos |
| `src/context/CartContext.tsx` | Guarda los items del carrito (`items`) |
| `src/components/HookExamples.tsx` | Demo interactiva con `useState` para búsquedas y contadores |

**Propósito docente**: El alumnado ve cómo inicializar estado (`useState(0)`, `useState([])`), actualizarlo (`setCount(prev => prev + 1)`) y pasar datos entre componentes.

---

### 2. **useMemo** — Evitar cálculos innecesarios (rendimiento)
| Dónde está | Qué hace |
|---|---|
| `src/App.tsx` línea ~119 | **Ordena la lista de productos** (por precio, nombre o categoría) solo cuando cambian `products`, `sortBy` o `sortDir`. Sin `useMemo`, React ordenaría en cada render (desperdicio) |
| `src/context/CartContext.tsx` líneas ~45-46 | Calcula el total de items (`count`) y el precio total (`total`) del carrito solo cuando cambian los items |
| `src/pages/Carrito.tsx` línea ~12 | Cuenta los items del carrito (ejemplo adicional) |

**Propósito docente**: El alumnado entiende por qué no conviene hacer cálculos costosos en cada render y cómo `useMemo` mejora el rendimiento cuando tienes listas grandes o operaciones complejas.

---

### 3. **useContext / createContext** — Compartir datos globales sin "prop drilling"
| Dónde está | Qué hace |
|---|---|
| `src/context/CartContext.tsx` | **Define el contexto `Ctx`** y crea el `CartProvider` (proveedor). Luego exporta `useCart()` para consumirlo |
| `src/App.tsx` (línea ~13) | Envuelve la app con `<CartProvider>` (en `main.tsx`) |
| Cualquier componente | Accede al carrito con `const { items, add, remove } = useCart()` sin pasar props por todos lados |
| `src/components/HookExamples.tsx` | Demo interactiva de uso de contextos |

**Propósito docente**: Sin `useContext`, tendrías que pasar el carrito de padre a hijo a hijo (mal). Con `useContext`, cualquier componente puede leerlo. El alumnado aprende cuándo usar contextos y cuándo son mejores que librerías como Redux.

---

### 4. **useEffect** — Efectos secundarios y sincronización
| Dónde está | Qué hace |
|---|---|
| `src/context/CartContext.tsx` líneas ~27-31 | **Guarda el carrito en `localStorage`** cada vez que `items` cambia. Si recargas, los datos persisten |
| `src/App.tsx` líneas ~33-48 | Maneja la navegación (enrutador): actualiza la URL y re-renderiza cuando cambias de página |
| `src/components/HookExamples.tsx` | Demo de `useDebounce` y `useFetch` (que usan `useEffect` internamente) |

**Propósito docente**: El alumnado aprende:
- Cuándo ejecutar un efecto (después del render, cuando cambian dependencias).
- Cómo definir dependencias correctamente para evitar loops infinitos.
- Cómo sincronizar datos entre React y APIs / `localStorage`.

---

## 🎯 Cómo estudiar estos hooks en el proyecto

1. **Lee el código en este orden**:
   - `src/App.tsx` → ve `useState`, `useMemo`, `useEffect` juntos
   - `src/context/CartContext.tsx` → ve cómo combinar todos los 4 hooks
   - `src/components/HookExamples.tsx` → prueba interactiva de cada hook

2. **Experimenta**:
   - Añade un `console.log` dentro de `useMemo` y observa cuándo se ejecuta
   - Comenta la línea `localStorage.setItem` en `useEffect` y recarga → verás que se pierde el carrito
   - Prueba a cambiar las dependencias `[items]` a `[]` o `[sortBy]` y observa comportamientos raros

3. **Ejercicios propuestos** (ver `src/hooks/README.md`):
   - Crea un nuevo contexto para el tema (claro/oscuro) con `createContext` + `useState`
   - Añade un `useEffect` que guarde el tema en `localStorage`
   - Usa `useMemo` para cualquier cálculo que hagas

---

## 📚 Referencias Bibliográficas

Este proyecto se basa en los siguientes recursos educativos y documentación oficial:

### Documentación oficial de React
1. **React Official Docs — Hooks**
   - URL: https://react.dev/reference/react
   - Temas: useState, useMemo, useContext, useEffect
   - Recomendado para: Aprender la sintaxis oficial y mejores prácticas

2. **React Official Docs — Building your own hooks**
   - URL: https://react.dev/learn/reusing-logic-with-custom-hooks
   - Temas: Composición de hooks, reutilización de lógica

3. **React Official Docs — Context**
   - URL: https://react.dev/reference/react/useContext
   - Temas: createContext, Provider, useContext, prop drilling

### Libros recomendados (en español)
1. **"React en acción" — Mark Thomas (2019)**
   - Enfoque: Introducción a React, componentes, hooks
   - Nivel: Principiante a intermedio
   - Disponible en: Librerías y plataformas digitales

2. **"Learning React" — Alex Banks & Eve Porcello (O'Reilly, 2020)**
   - Enfoque: Fundamentos de React, patrones funcionales
   - Nivel: Principiante
   - URL: https://www.oreilly.com/library/view/learning-react-2nd/9781492051718/

3. **"Pro React" — Cassio de Sousa Antonio (2015)**
   - Enfoque: Patrones avanzados, arquitectura
   - Nivel: Intermedio

### Artículos y tutoriales en línea
1. **"Understanding React Hooks" — Kent C. Dodds**
   - URL: https://kentcdodds.com/blog/react-hooks-pitfalls
   - Temas: Errores comunes, mejores prácticas

2. **"useEffect Dependencies Array Explained" — Dan Abramov**
   - URL: https://overreacted.io/a-complete-guide-to-useeffect/
   - Temas: Dependencias en useEffect, cierres (closures)

3. **"Optimizing Performance with useMemo and useCallback" — Web Dev**
   - URL: https://web.dev/react-performance/
   - Temas: Optimización, memoización

### TypeScript + React
1. **"TypeScript Handbook — React"**
   - URL: https://www.typescriptlang.org/docs/handbook/react.html
   - Temas: Tipado en componentes, props, hooks con tipos

2. **"React TypeScript Cheatsheet"**
   - URL: https://react-typescript-cheatsheet.netlify.app/
   - Temas: Patterns, ejemplos, guía rápida

### Herramientas y build tools
1. **Vite Official Documentation**
   - URL: https://vitejs.dev/
   - Temas: Build, HMR, optimización

2. **Tailwind CSS Documentation**
   - URL: https://tailwindcss.com/docs
   - Temas: Utilidades CSS, responsiveness

### Patrones y arquitectura
1. **"Composition vs. Inheritance in React" — React Docs**
   - URL: https://react.dev/learn/thinking-in-react
   - Temas: Separación de responsabilidades

2. **"State Management in React" — Robin Wieruch**
   - URL: https://www.robinwieruch.de/react-state/
   - Temas: useState, useContext, Redux alternatives

3. **"Understanding useContext and useReducer" — LogRocket**
   - URL: https://blog.logrocket.com/
   - Temas: Context API, manejo de estado complejo

### Videos educativos (YouTube)
1. **"React Hooks Tutorial" — freeCodeCamp**
   - Duración: ~2 horas
   - Temas: useState, useEffect, useMemo, useContext
   - URL: Buscar en freeCodeCamp

2. **"The Beginner's Guide to React Hooks" — egghead.io**
   - Temas: Introducción a hooks
   - URL: https://egghead.io/

### Comunidades y foros
1. **Stack Overflow** — react, react-hooks, javascript
   - URL: https://stackoverflow.com/questions/tagged/react
   - Recomendado para: Resolver problemas específicos

2. **Reddit — r/reactjs**
   - URL: https://reddit.com/r/reactjs
   - Recomendado para: Discusiones, consejos, mejores prácticas

3. **Discord communities**
   - Reactiflux Discord
   - URL: https://www.reactiflux.com/

### Herramientas de aprendizaje interactivo
1. **CodePen** — React examples
   - URL: https://codepen.io/
   - Recomendado para: Experimentar rápidamente

2. **CodeSandbox** — React templates
   - URL: https://codesandbox.io/
   - Recomendado para: Crear proyectos sin configuración

3. **Scrimba** — Interactive React courses
   - URL: https://scrimba.com/
   - Recomendado para: Aprendizaje guiado con ejercicios

### Cursos online
1. **"The Complete React Developer Course 2024" — Udemy**
   - Duración: ~50 horas
   - Temas: React, hooks, arquitectura

2. **"React - The Complete Guide" — Udemy (Maximilian Schwarzmüller)**
   - Duración: ~45 horas
   - Temas: React, hooks, patrones

3. **"Advanced React Patterns" — frontendmasters.com**
   - Duración: ~4 horas
   - Nivel: Intermedio-Avanzado

### Documentación relacionada (en este proyecto)
- [src/hooks/README.md](src/hooks/README.md) — Explicación detallada de los 4 hooks
- [src/App.tsx](src/App.tsx) — Aplicación de useState, useMemo, useEffect
- [src/context/CartContext.tsx](src/context/CartContext.tsx) — Implementación de useContext

---

## 🎓 Estructura recomendada de estudio

1. **Semana 1: Conceptos básicos**
   - Leer React Docs (Hooks)
   - Ver videos introductorios (freeCodeCamp)

2. **Semana 2: Práctica**
   - Clonar este proyecto
   - Completar ejercicios en `src/hooks/README.md`
   - Experimentar en CodeSandbox

3. **Semana 3: Proyectos**
   - Crear un pequeño proyecto propio (TODO list, Weather app)
   - Aplicar los 4 hooks
   - Subir a GitHub

4. **Semana 4: Profundización**
   - Leer artículos de Dan Abramov
   - Estudiar TypeScript + React
   - Explorar patrones avanzados

---

(Si quieres, puedo añadir un archivo `LEARNING_PATH.md` con ejercicios paso a paso y tests autocorregibles.)

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
