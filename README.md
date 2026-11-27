# CodeSprout

Academia de programación **de demostración**: oferta académica, inscripción, campus del estudiante y secretaría,
en español e inglés. **[Ver el sitio](https://codesprout-academy.vercel.app/)**

*A demo programming academy: course catalog, enrollment, student campus and registrar's office, in Spanish and English.*

> La institución, los docentes, los aranceles, las notas y los certificados son ficticios. No se cobra nada.

![Portada de CodeSprout](docs/portada.jpg)

## Cómo funciona

No hay servidor ni base de datos. El catálogo está en el código y todo lo que hace cada persona (inscripciones,
vacantes, avance, anuncios) se guarda en su propio navegador: nadie ve ni modifica los datos de otro.

El ingreso es simulado: se entra con un botón, como **estudiante** o como **administrador**.

### El recorrido del estudiante

1. Elegir una materia en la **oferta académica**, con buscador y filtros por escuela y nivel.
2. Sumarla a la inscripción y confirmar. Se descuenta la vacante y queda una **constancia** imprimible.
3. Cursarla desde **Mi campus**: avance, próxima clase, logros, horario semanal, analítico y pagos.
4. Al completar todas las clases, obtener el **certificado**, apaisado y listo para imprimir.

Si una materia se queda sin vacantes, cualquiera puede agregarlas desde el mismo aviso, para que la demo nunca
quede trabada.

![Oferta académica](docs/oferta.jpg)
![Mi campus](docs/campus.jpg)
![Certificado de aprobación](docs/certificado.jpg)

### La secretaría

- Recaudación por mes, inscripciones por escuela, ocupación por materia y avisos de pocas vacantes.
- Edición de arancel, vacantes y publicación de cada materia.
- Inscripciones con búsqueda, anulación y exportación a CSV.
- Estudiantes, docentes y anuncios que aparecen en la cinta superior del sitio.

Con **"Cargar inscripciones de ejemplo"** el tablero se llena de datos ficticios.

![Secretaría académica](docs/secretaria.jpg)

## De DevBoost a CodeSprout

DevBoost fue mi primer proyecto en React: una tienda de cursos hecha para aprender el framework. Años después lo
rehíce desde cero con las prácticas que uso hoy, y cambió de nombre y de identidad.

| | DevBoost | CodeSprout |
|---|---|---|
| Idea | Tienda de cursos | Academia: escuelas, plan de estudios, correlativas, campus |
| Marca | DevBoost | Verde, el escudo con un brote y "aprender haciendo" |
| Base | Create React App, JavaScript | Next.js 15 (App Router), React 19, TypeScript |
| Estilos | SASS y Material UI | Tailwind CSS y [Blossom UI](https://blossomui.vercel.app/), mi librería |
| Datos | Firebase, escrito desde el navegador sin autenticación | En el navegador de cada visitante |
| Idiomas | Uno | Español e inglés |
| Tema | Claro | Claro, oscuro o el del sistema |

La versión anterior se conserva en la rama [`devboost-legacy`](../../tree/devboost-legacy).

## Detalles

- Páginas estáticas, una por idioma y materia.
- Navegación optimista: el menú responde al instante y las pantallas con datos muestran un esqueleto con su misma
  forma. La espera de esas pantallas es **simulada** (600 ms), porque no hay servidor.
- Diseño para celular, con teclado y lectores de pantalla en cuenta, y respeto por "reducir movimiento".

## Correrlo

Hace falta Node 22.

```bash
npm install
npm run dev
```

| Carpeta | Qué hay |
|---|---|
| `src/app/[lang]` | Las rutas |
| `src/components` | Las pantallas y sus piezas |
| `src/lib` | Catálogo, textos, estado de la demo, tema y navegación |
