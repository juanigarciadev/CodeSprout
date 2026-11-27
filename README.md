# CodeSprout

Academia de cursos de programación **de demostración**: catálogo, carrito, compra simulada y panel de administración.
En español e inglés, con componentes de [Blossom UI](https://blossomui.vercel.app/).

```bash
npm install
npm run dev
```

El login es simulado (estudiante o administrador) y los cambios se guardan solo en el navegador de cada visitante.
No hay servidor ni base de datos: el catálogo sale de `src/lib/courses.ts`.
La institución, los docentes, los aranceles y los certificados son ficticios.

Antes se llamaba DevBoost; esa versión quedó en la rama `devboost-legacy`.
