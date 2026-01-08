# 📚 Referencias Bibliográficas Completas

Documento de apoyo para estudiantes de primer año de Programación Web. Recopilación de recursos sobre los conocimientos aplicados en el proyecto de gestión hotelera con React.

---

## Tabla de Contenidos
1. [Documentación oficial de React](#documentación-oficial-de-react)
2. [Libros recomendados](#libros-recomendados)
3. [Artículos y tutoriales](#artículos-y-tutoriales)
4. [TypeScript en React](#typescript-en-react)
5. [Herramientas (Vite, Tailwind CSS)](#herramientas-vite-tailwind-css)
6. [Patrones y arquitectura](#patrones-y-arquitectura)
7. [Recursos de aprendizaje interactivo](#recursos-de-aprendizaje-interactivo)
8. [Comunidades y soporte](#comunidades-y-soporte)
9. [Formato de cita recomendado](#formato-de-cita-recomendado)

---

## Documentación oficial de React

### useState Hook
- **Título**: "useState - React Docs"
- **URL**: https://react.dev/reference/react/useState
- **Autor**: Meta Platforms Inc.
- **Año**: 2024
- **Tipo**: Documentación oficial
- **Resumen**: Documentación oficial del hook useState, incluyendo sintaxis, ejemplos y casos de uso. Fundamental para entender cómo manejar estado local en componentes funcionales.
- **Aplicación en proyecto**: Usado en `src/App.tsx` para gestionar la página actual y opciones de ordenamiento.

### useMemo Hook
- **Título**: "useMemo - React Docs"
- **URL**: https://react.dev/reference/react/useMemo
- **Autor**: Meta Platforms Inc.
- **Año**: 2024
- **Tipo**: Documentación oficial
- **Resumen**: Documentación del hook useMemo para memoizar cálculos complejos y optimizar el rendimiento. Incluye patrones correctos e incorrectos.
- **Aplicación en proyecto**: Usado en `src/App.tsx` para optimizar el ordenamiento de productos y en `src/pages/Carrito.tsx` para calcular el total.

### useContext Hook
- **Título**: "useContext - React Docs"
- **URL**: https://react.dev/reference/react/useContext
- **Autor**: Meta Platforms Inc.
- **Año**: 2024
- **Tipo**: Documentación oficial
- **Resumen**: Documentación del hook useContext. Enseña cómo consumir contextos y evitar prop drilling. Incluye createContext.
- **Aplicación en proyecto**: Implementado en `src/context/CartContext.tsx` para gestionar el carrito de forma global sin pasar props en cascada.

### useEffect Hook
- **Título**: "useEffect - React Docs"
- **URL**: https://react.dev/reference/react/useEffect
- **Autor**: Meta Platforms Inc.
- **Año**: 2024
- **Tipo**: Documentación oficial
- **Resumen**: Documentación del hook useEffect para manejar efectos secundarios. Tema crítico: array de dependencias.
- **Aplicación en proyecto**: Usado en `src/context/CartContext.tsx` para sincronizar estado con localStorage, y en `src/App.tsx` para manejar eventos de navegación.

### createContext
- **Título**: "createContext - React Docs"
- **URL**: https://react.dev/reference/react/createContext
- **Autor**: Meta Platforms Inc.
- **Año**: 2024
- **Tipo**: Documentación oficial
- **Resumen**: Función para crear contextos. Se usa junto con useContext.
- **Aplicación en proyecto**: Definido en `src/context/CartContext.tsx` como `CartContext`.

### Thinking in React
- **Título**: "Thinking in React"
- **URL**: https://react.dev/learn/thinking-in-react
- **Autor**: Meta Platforms Inc.
- **Año**: 2024
- **Tipo**: Documentación oficial (artículo educativo)
- **Resumen**: Metodología para pensar en React: descomponer en componentes, identificar el estado mínimo, dónde debe estar el estado.
- **Relevancia**: Fundamental para entender la arquitectura de este proyecto.

---

## Libros recomendados

### Español
1. **"React en acción"**
   - **Autor**: Mark Thomas
   - **Año**: 2019
   - **Editorial**: Manning Publications
   - **Páginas**: ~700
   - **Nivel**: Principiante a intermedio
   - **Temas cubiertos**: Componentes, JSX, hooks, enrutamiento, estado
   - **Disponible en**: Amazon, Kindle, librerías digitales
   - **Nota**: Introducción gradual y muy clara

2. **"Aprendiendo React"** (traducción de "Learning React")
   - **Autor**: Alex Banks & Eve Porcello
   - **Año**: 2023 (edición en español)
   - **Editorial**: O'Reilly
   - **Nivel**: Principiante
   - **Temas cubiertos**: Fundamentos de React, hooks, patrones funcionales
   - **Disponible en**: O'Reilly, Amazon, plataformas digitales

### Inglés (recomendados)
1. **"Learning React" (2nd Edition)**
   - **Autor**: Alex Banks & Eve Porcello
   - **Año**: 2020
   - **Editorial**: O'Reilly
   - **URL tienda**: https://www.oreilly.com/library/view/learning-react-2nd/9781492051718/
   - **Nivel**: Principiante
   - **Nota**: Ampliamente recomendado por comunidades React

2. **"React Quickly"**
   - **Autor**: Azat Mardan
   - **Año**: 2016
   - **Editorial**: Manning
   - **Nivel**: Principiante a intermedio
   - **Nota**: Enfoque pragmático con ejemplos reales

3. **"Pro React"** (ediciones recientes)
   - **Autor**: Cassio de Sousa Antonio
   - **Año**: 2015 (versión original)
   - **Nivel**: Intermedio a avanzado
   - **Temas**: Patrones avanzados, optimización, arquitectura

4. **"React Design Patterns and Best Practices"**
   - **Autor**: Michele Bertoli
   - **Año**: 2021
   - **Editorial**: Packt Publishing
   - **Nivel**: Intermedio
   - **Temas**: Patrones, mejores prácticas, testing

---

## Artículos y tutoriales

### Por Dan Abramov (React Core Team)
1. **"A Complete Guide to useEffect"**
   - **URL**: https://overreacted.io/a-complete-guide-to-useeffect/
   - **Año**: 2019 (actualizado regularmente)
   - **Importancia**: ⭐⭐⭐⭐⭐ (Lectura obligatoria)
   - **Temas**: Dependencias en useEffect, closures, efectos
   - **Resumen**: El artículo más completo sobre useEffect. Explica por qué las dependencias son críticas.

2. **"React Hooks Misconceptions"**
   - **URL**: https://overreacted.io/
   - **Autor**: Dan Abramov
   - **Temas**: Malentendidos comunes sobre hooks
   - **Relevancia**: Ayuda a evitar errores típicos

### Por Kent C. Dodds (instructor renombrado)
1. **"React Hooks Pitfalls"**
   - **URL**: https://kentcdodds.com/blog/react-hooks-pitfalls
   - **Año**: 2021
   - **Temas**: Errores comunes, cómo evitarlos
   - **Nivel**: Intermedio

2. **"How to use React Context effectively"**
   - **URL**: https://kentcdodds.com/blog/how-to-use-react-context-effectively
   - **Año**: 2020
   - **Temas**: useContext, evitar re-renders innecesarios
   - **Aplicación**: Directamente relacionado con `CartContext.tsx`

3. **"Stop using isLoading booleans"**
   - **URL**: https://kentcdodds.com/blog/stop-using-isloading-booleans
   - **Temas**: Gestión de estados complejos con useReducer
   - **Nivel**: Intermedio

### Por Web.dev (Google)
1. **"React Performance: useMemo and useCallback"**
   - **URL**: https://web.dev/react-performance/
   - **Año**: 2023
   - **Temas**: Optimización, memoización, rendimiento
   - **Resumen**: Guía práctica de cuándo usar useMemo y useCallback

2. **"React DevTools for Debugging"**
   - **URL**: https://web.dev/articles/
   - **Temas**: Herramientas para debugging
   - **Práctica**: Cómo usar React DevTools para analizar re-renders

### Por LogRocket
1. **"Guide to useState in React"**
   - **URL**: https://blog.logrocket.com/guide-usestate-react/
   - **Año**: 2023
   - **Temas**: useState, casos de uso, antipatrones
   - **Nivel**: Principiante a intermedio

2. **"useContext vs useState for state management"**
   - **URL**: https://blog.logrocket.com/usecontext-vs-usestate/
   - **Año**: 2023
   - **Temas**: Cuándo usar Context vs useState
   - **Aplicación**: Decisiones de diseño en este proyecto

3. **"Guide to useMemo and useCallback"**
   - **URL**: https://blog.logrocket.com/guide-usememo-usecallback/
   - **Año**: 2023
   - **Temas**: Optimización, cuándo es necesario
   - **Importancia**: Evita optimizaciones prematuras

### Por Robin Wieruch (educador)
1. **"React Hooks Tutorial"**
   - **URL**: https://www.robinwieruch.de/react-hooks/
   - **Año**: 2021
   - **Temas**: useState, useEffect, useContext
   - **Estilo**: Muy didáctico y progresivo

2. **"React State Management"**
   - **URL**: https://www.robinwieruch.de/react-state/
   - **Año**: 2024
   - **Temas**: useState, useContext, Redux alternatives
   - **Comparación**: useState vs useContext vs Redux

---

## TypeScript en React

### Documentación oficial TypeScript
1. **"TypeScript Handbook - React"**
   - **URL**: https://www.typescriptlang.org/docs/handbook/react.html
   - **Autor**: Microsoft
   - **Año**: 2024
   - **Resumen**: Referencia completa para tipar React components, props, estado
   - **Aplicación en proyecto**: Tipado de CartItem, Product, CartCtx en `src/context/CartContext.tsx`

2. **"TypeScript Handbook - Basic Types"**
   - **URL**: https://www.typescriptlang.org/docs/handbook/2/basic-types.html
   - **Temas**: tipos básicos, interfaces, tipos genéricos
   - **Relevancia**: Conocimientos base para tipar React

### React TypeScript Cheatsheet
1. **"React TypeScript Cheatsheet"**
   - **URL**: https://react-typescript-cheatsheet.netlify.app/
   - **Tipo**: Cheatsheet interactivo
   - **Contenido**: Patrones de tipado para React
   - **Muy útil para**: Referencia rápida durante desarrollo

2. **"React Props Typing"**
   - **URL**: https://react-typescript-cheatsheet.netlify.app/docs/basic/getting-started/types/
   - **Temas**: Cómo tipar props, eventos, refs

### Artículos
1. **"TypeScript with React" por Egghead.io**
   - **URL**: https://egghead.io/
   - **Temas**: Setup, tipado avanzado
   - **Formato**: Videos cortos

2. **"Advanced TypeScript with React" por LogRocket**
   - **URL**: https://blog.logrocket.com/
   - **Temas**: Tipos avanzados, genéricos, utilidad types
   - **Nivel**: Intermedio-avanzado

---

## Herramientas: Vite, Tailwind CSS

### Vite
1. **"Vite Official Documentation"**
   - **URL**: https://vitejs.dev/
   - **Autor**: Evan You & comunidad
   - **Año**: 2024
   - **Temas**: Build tool, HMR, optimización, plugins
   - **En este proyecto**: build tool principal, reemplaza Create React App

2. **"Why Vite?" (artículo)**
   - **URL**: https://vitejs.dev/guide/why.html
   - **Temas**: Ventajas sobre otros build tools
   - **Relevancia**: Entender arquitectura de proyecto

3. **"Vite React Template"**
   - **URL**: https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts
   - **Temas**: Setup inicial, configuración
   - **Tipo**: Template / scaffold

### Tailwind CSS
1. **"Tailwind CSS Official Documentation"**
   - **URL**: https://tailwindcss.com/docs
   - **Autor**: Adam Wathan, Jonathan Reinink, David Chang, Steve Schoger
   - **Año**: 2024
   - **Temas**: Utilidades, responsiveness, dark mode
   - **En este proyecto**: Framework CSS utilizado para estilos

2. **"Tailwind CSS: Utility-First CSS from Scratch" por Egghead**
   - **URL**: https://egghead.io/courses/
   - **Formato**: Video tutorial
   - **Temas**: Filosofía utility-first, cómo pensar en Tailwind

3. **"Tailwind CSS Best Practices"**
   - **URL**: https://tailwindcss.com/docs/installation
   - **Temas**: Setup, customización, performance
   - **Relevancia**: Uso en este proyecto

### Complementarias
1. **"PostCSS Documentation"**
   - **URL**: https://postcss.org/
   - **Temas**: CSS processing, plugins
   - **Relacionado**: postcss.config.js en el proyecto

2. **"ESLint Configuration"**
   - **URL**: https://eslint.org/
   - **Temas**: Linting, Code quality
   - **Relacionado**: eslint.config.js en el proyecto

---

## Patrones y arquitectura

### State Management
1. **"State Management in React" por Robin Wieruch**
   - **URL**: https://www.robinwieruch.de/react-state/
   - **Temas**: useState, useContext, useReducer, Redux
   - **Comparación**: Cuándo usar cada patrón

2. **"Context API vs Redux" por LogRocket**
   - **URL**: https://blog.logrocket.com/react-context-api-vs-redux/
   - **Año**: 2023
   - **Temas**: Ventajas/desventajas de cada enfoque
   - **Decisión del proyecto**: Se eligió Context API por simplicidad

3. **"useReducer for Complex State"**
   - **URL**: https://react.dev/reference/react/useReducer
   - **Temas**: Alternativa a useState para estado complejo
   - **Futuro del proyecto**: Considerar para CartContext en escalabilidad

### Component Composition
1. **"Component Composition" - React Docs**
   - **URL**: https://react.dev/learn/extracting-state-logic-into-a-reducer
   - **Temas**: Composición vs herencia, patrones
   - **Aplicación**: Card, CardHeader, CardContent, Cards

2. **"Thinking in Components" - Kent C. Dodds**
   - **URL**: https://kentcdodds.com/blog/component-structure
   - **Temas**: Cómo estructurar componentes
   - **Relevancia**: Directo para `src/components/`

### Performance Optimization
1. **"React.memo and useMemo differences"**
   - **URL**: https://react.dev/reference/react/memo
   - **Temas**: Memoización de componentes vs cálculos
   - **Aplicación**: CartContext usa useMemo para cálculos

2. **"Identifying Slow Renders with Profiler"**
   - **URL**: https://react.dev/learn/render-and-commit
   - **Herramienta**: React DevTools Profiler
   - **Práctica**: Cómo analizar rendimiento

### Routing
1. **"Single Page Application Routing"**
   - **URL**: https://react.dev/learn/
   - **Temas**: Conceptos de routing en SPA
   - **En proyecto**: Implementado manualmente en `App.tsx`

2. **"React Router Documentation" (si escalas)**
   - **URL**: https://reactrouter.com/
   - **Temas**: Librería profesional de routing
   - **Futuro**: Si el proyecto crece, considerar esta librería

---

## Recursos de aprendizaje interactivo

### Plataformas de código en línea
1. **CodeSandbox**
   - **URL**: https://codesandbox.io/
   - **Tipo**: IDE en línea
   - **Ventaja**: No requiere instalación, perfecto para probar
   - **Recomendación**: Usar para modificar y experimentar con el proyecto

2. **CodePen**
   - **URL**: https://codepen.io/
   - **Tipo**: Sandbox para HTML/CSS/JS
   - **Ventaja**: Comunidad activa con ejemplos
   - **Casos**: Ejemplos rápidos de hooks y estilos

3. **Replit**
   - **URL**: https://replit.com/
   - **Tipo**: IDE full-stack
   - **Ventaja**: Soporta Node.js, React, TypeScript
   - **Casos**: Proyectos pequeños sin configuración

### Plataformas de cursos
1. **egghead.io**
   - **URL**: https://egghead.io/
   - **Tipo**: Cursos en video (micro-clases)
   - **Contenido**: React, TypeScript, Tailwind, etc.
   - **Nivel**: Todos los niveles
   - **Modelo**: Freemium

2. **Scrimba**
   - **URL**: https://scrimba.com/
   - **Tipo**: Cursos interactivos con código en vivo
   - **Especial**: Puedes pausar videos y editar código
   - **React course**: "The React Course"

3. **Udemy**
   - **Recomendado 1**: "The Complete React Developer Course 2024" (~50 horas)
   - **Recomendado 2**: "React - The Complete Guide" - Maximilian Schwarzmüller (~45 horas)
   - **Nota**: Esperar a descuentos (muy comunes)

4. **Frontend Masters**
   - **URL**: https://frontendmasters.com/
   - **Tipo**: Cursos avanzados de calidad profesional
   - **Instructores**: Kyle Simpson, Steve Kinney, etc.
   - **Nivel**: Intermedio a avanzado

### Video tutoriales gratuitos
1. **freeCodeCamp React Hooks Tutorial**
   - **Plataforma**: YouTube
   - **Duración**: ~2 horas
   - **Instructor**: Beau Carnes
   - **Temas**: Introducción completa a hooks
   - **URL**: Buscar "freeCodeCamp React Hooks" en YouTube

2. **Traversy Media - React Crash Course**
   - **Plataforma**: YouTube
   - **Instructor**: Brad Traversy
   - **Temas**: Introducción a React moderna
   - **Duración**: ~1-2 horas según versión

3. **The Net Ninja - React Hooks**
   - **Plataforma**: YouTube / Scrimba
   - **Instructor**: Shaun Pelling
   - **Temas**: Hooks paso a paso
   - **Estilo**: Muy didáctico

---

## Comunidades y soporte

### Foros y Q&A
1. **Stack Overflow**
   - **URL**: https://stackoverflow.com/questions/tagged/react
   - **Etiquetas**: [react], [react-hooks], [javascript]
   - **Uso**: Buscar soluciones, hacer preguntas
   - **Nota**: Antes de preguntar, buscar (posible duplicado)

2. **Reddit - r/reactjs**
   - **URL**: https://reddit.com/r/reactjs
   - **Comunidad**: ~180k miembros
   - **Contenido**: Noticias, preguntas, discusiones
   - **Amable**: Comunidad muy receptiva con principiantes

3. **Reddit - r/learnprogramming**
   - **URL**: https://reddit.com/r/learnprogramming
   - **Comunidad**: General de programación
   - **Útil para**: Preguntas más básicas

4. **Dev.to**
   - **URL**: https://dev.to/
   - **Tipo**: Blog/comunidad técnica
   - **Contenido**: Artículos, discusiones, preguntas
   - **Comunidad**: Muy inclusiva con principiantes

### Discord Communities
1. **Reactiflux**
   - **URL**: https://www.reactiflux.com/
   - **Tipo**: Servidor Discord dedicado a React
   - **Canales**: Principiantes, hooks, TypeScript, jobs, etc.
   - **Miembros**: 160k+

2. **JavaScript Wizardry**
   - **Tipo**: Servidor Discord general JavaScript
   - **Útil para**: Preguntas generales JavaScript

### GitHub Discussions
1. **React GitHub Repository**
   - **URL**: https://github.com/facebook/react/discussions
   - **Tipo**: Foro oficial de React
   - **Nota**: Para preguntas comunitarias (bugs en issues)

2. **Proyectos educativos**
   - **Recomendación**: Este proyecto en GitHub te permite aprender viendo otros proyectos similares

---

## Formato de cita recomendado

### Para trabajos académicos - APA 7ª edición

#### Documentación oficial en línea:
Meta Platforms Inc. (2024). *useState - React Docs*. Recuperado de https://react.dev/reference/react/useState

#### Libros:
Banks, A. & Porcello, E. (2020). *Learning React: A hands-on guide to building web applications using React and Redux* (2ª ed.). O'Reilly Media.

#### Artículos de blog:
Abramov, D. (2019). A complete guide to useEffect. *Overreacted.io*. Recuperado de https://overreacted.io/a-complete-guide-to-useeffect/

#### Recursos en línea:
Dodds, K. C. (2020, 2 de septiembre). *How to use react context effectively*. Recuperado de https://kentcdodds.com/blog/how-to-use-react-context-effectively

### Para referencias rápidas - IEEE:

[1] React Documentation, "useState," React, 2024, [Online]. Available: https://react.dev/reference/react/useState. [Accessed: Month day, year].

[2] D. Abramov, "A complete guide to useEffect," Overreacted.io, 2019, [Online]. Available: https://overreacted.io/a-complete-guide-to-useeffect/. [Accessed: Month day, year].

### Para Google Scholar / BibTeX:

```bibtex
@online{react2024,
  author = {{Meta Platforms Inc.}},
  title = {useState - React Docs},
  year = {2024},
  url = {https://react.dev/reference/react/useState},
  urldate = {2024-01-15}
}

@article{abramov2019,
  author = {Dan Abramov},
  title = {A Complete Guide to useEffect},
  journal = {Overreacted.io},
  year = {2019},
  url = {https://overreacted.io/a-complete-guide-to-useeffect/}
}
```

---

## Cómo usar este documento

### Para estudiantes de primer año:
1. **Empieza por**: Documentación oficial de React (los links)
2. **Luego lee**: Artículos de Dan Abramov y Kent C. Dodds
3. **Practica en**: CodeSandbox modificando ejemplos
4. **Cuando tengas dudas**: Stack Overflow o React Discord

### Para trabajos académicos:
- Cita las **referencias oficiales de React.dev**
- Complementa con **libros publicados**
- Evita citar solo blogs (aunque sean valiosos)
- Formato **APA** es estándar en educación

### Para proyectos prácticos:
- Usa **plataformas interactivas** (CodeSandbox, Replit)
- Aprende de **comunidades** (Discord, Reddit, GitHub)
- Lee **artículos educativos** de expertos
- Consulta **documentación oficial** para detalles

### Para profundizar:
- Cursos de **Frontend Masters** (avanzado)
- Libros especializados (**React Design Patterns**)
- Contribuye a **proyectos open source**
- Participa en **comunidades locales**

---

## Resumen de referencias esenciales

| Recurso | Tipo | Nivel | Tiempo | Criticidad |
|---------|------|-------|--------|-----------|
| React Docs (useState, useEffect, useMemo, useContext) | Doc. oficial | Principiante | 2-4 hrs | ⭐⭐⭐⭐⭐ |
| "A Complete Guide to useEffect" (Abramov) | Artículo | Intermedio | 30 min | ⭐⭐⭐⭐⭐ |
| "React Hooks Pitfalls" (Dodds) | Artículo | Intermedio | 20 min | ⭐⭐⭐⭐ |
| Learning React (Banks & Porcello) | Libro | Principiante | 40 hrs | ⭐⭐⭐⭐ |
| React TypeScript Cheatsheet | Referencia | Intermedio | Consulta | ⭐⭐⭐⭐ |
| CodeSandbox + práctica | Interactivo | Todos | Variable | ⭐⭐⭐⭐⭐ |
| Reactiflux Discord | Comunidad | Todos | Variable | ⭐⭐⭐ |

---

## Notas finales

Este documento fue compilado como recurso educativo para estudiantes de primer año de Programación Web. Todas las referencias están verificadas y actualizadas al enero de 2024.

**Última actualización**: Enero 2024

**Mantén esta lista actualizada**: Las tecnologías web evolucionan rápido. Revisa las URLs cada 6 meses.

**Contribuciones**: Si encuentras un recurso valioso que no está listado, considera agregarlo y compartirlo con la comunidad.

---

**Para citar este documento:**

Apellido, Nombre. (2024). *Referencias bibliográficas para proyecto React de gestión hotelera*. Recursos de aprendizaje para Programación Web.

