# Proyectos — guía de configuración

Cada proyecto tiene **dos archivos con el mismo nombre**, uno por idioma:

```
src/content/projects/es/shields.mdx   → /proyectos/shields
src/content/projects/en/shields.mdx   → /en/projects/shields
```

El nombre del archivo es la URL (`shields` → `/proyectos/shields`): en minúsculas, sin espacios ni tildes. Si falta el archivo `en/`, el proyecto no aparece en inglés.

Este README no se publica (está excluido en `src/content.config.ts`).

---

## Plantilla completa

```yaml
---
# ── Obligatorios ─────────────────────────────────────────────
title: "GAD Ibarra — Name Checker"
description: "Resumen de 1–3 frases. Aparece como entradilla y en Google."
role: "Desarrollo full-stack, diseño UI/UX"
order: 5
year: "2024"
kind: "web"

# ── Aspecto en el mosaico ────────────────────────────────────
color: "red"
art: "dots"
size: "wide"
stack: [PHP, ScriptCase, SQL, JavaScript]

# ── Enlaces ──────────────────────────────────────────────────
liveUrl: "https://…"
links:
  - label: "Demo"
    url: "https://…"
  - label: "Google Play"
    url: "https://…"

# ── Galería ──────────────────────────────────────────────────
images:
  - "/images/projects/shields/01.jpg"
  - src: "/images/projects/shields/02.jpg"
    caption: "Mapa de sectores"

# ── Estado e inicio ──────────────────────────────────────────
featured: 1
status: "archived"
archiveUrl: "https://web.archive.org/web/2024/https://…"

# ── Otros ────────────────────────────────────────────────────
credit: "Diseño y desarrollo web por Wilson Yépez / @prywdev"
---
Texto largo del proyecto (Markdown). Puedes usar **negritas**, listas,
enlaces y subtítulos con `## Título`.
```

---

## Campos

### Obligatorios

| Campo         | Tipo                   | Qué hace                                                                                                                                                       |
| :------------ | :--------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`       | texto                  | Título. Si lleva `—` (raya con espacios), la parte izquierda sale grande en el mosaico y la derecha como subtítulo pequeño: `"RetroWiki — Organización gubernamental"`. |
| `description` | texto                  | Entradilla de la página del proyecto y descripción para buscadores y redes sociales.                                                                           |
| `role`        | texto                  | Tu rol. Sale en la ficha lateral y al pasar el mouse por la tarjeta del mosaico.                                                                               |
| `order`       | número                 | Orden en la página Proyectos (1 primero). Define también cuál es el "Siguiente proyecto".                                                                      |
| `year`        | texto                  | Año que se muestra, entre comillas: `"2024"` o `"2023–2024"`.                                                                                                  |
| `kind`        | `web` · `game` · `app` · `tool` · `plugin` | Tipo de proyecto. Alimenta los filtros de la página Proyectos y se traduce solo ("Videojuego" / "Game", "Herramienta" / "Tool", "Plugin WordPress" / "WordPress plugin"). |

### Aspecto

| Campo   | Valores                                                              | Por defecto | Qué hace                                                                                                                                     |
| :------ | :------------------------------------------------------------------- | :---------- | :------------------------------------------------------------------------------------------------------------------------------------------- |
| `color` | `orange` `lime` `blue` `yellow` `pink` `purple` `cyan` `red` `cream` | `purple`    | Color del bloque en el mosaico y del hero del proyecto.                                                                                      |
| `art`   | nombre o logo propio                                                 | `dots`      | Ilustración animada del bloque (mosaico, portada y "Siguiente proyecto"). Ver **[Arte del bloque](#arte-del-bloque)**.                       |
| `size`  | `sm` `tall` `wide`                                                   | `sm`        | Tamaño en el mosaico (escritorio): `sm` = 1 celda, `tall` = doble de alto, `wide` = doble de ancho. En móvil todos ocupan el ancho completo. |
| `stack` | lista de textos                                                      | `[]`        | Tecnologías. Salen como etiquetas en la ficha: `[Unity 3D, C#, SQL]`.                                                                        |

Colores de referencia:

| `orange` | `lime`  | `blue`  | `yellow` | `pink`  | `purple` | `cyan`  | `red`   | `cream` |
| :------- | :------ | :------ | :------- | :------ | :------- | :------ | :------ | :------ |
| #FF4D00  | #1FE25C | #1F4BFF | #FFD400  | #FF5FA2 | #7C5CFC  | #4FD8E0 | #F2261D | #F4EBDD |

### Enlaces

| Campo     | Tipo                      | Qué hace                                                                                                                                                |
| :-------- | :------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `liveUrl` | URL                       | Enlace principal. Muestra **"Ver sitio en vivo ↗"** arriba en el hero (con punto verde) y en la ficha lateral. Déjalo vacío (`""`) o quítalo si no hay. |
| `links`   | lista de `{ label, url }` | Botones extra con tu propio texto (demo, video, tienda, repositorio…). Salen en la ficha, junto al principal.                                           |

> **Regla de repositorios:** solo se enlaza el código de los repos **públicos** (`label: "Código en GitHub"` / `"Source on GitHub"`). Los privados se describen sin enlace al código. Los productos que se venderán (p. ej. `tiktok-monitor`) llevan `"Demo bajo pedido"` → `https://pryw.dev/#contacto` (en inglés, `https://pryw.dev/en#contacto`).

### Galería

| Campo    | Tipo  | Qué hace                                                                                                                           |
| :------- | :---- | :--------------------------------------------------------------------------------------------------------------------------------- |
| `images` | lista | Galería de fotos. Mosaico a todo el ancho bajo el texto; al hacer clic se abre el visor (flechas, teclado ← →, deslizar en móvil). |

Cada foto puede ser:

```yaml
images:
  - "/images/projects/shields/01.jpg" # solo la ruta
  - src: "/images/projects/shields/02.jpg" # ruta + pie de foto
    caption: "Pantalla de incidente"
```

- Guarda las fotos en `public/images/projects/<proyecto>/`. En el frontmatter la ruta empieza en `/images/…`, sin `public`.
- Con 3 fotos o más, la primera sale grande. La última se estira para no dejar huecos.
- Recomendado: JPG o WebP, máx. ~1920 px de ancho y menos de ~300 KB.

### Estado e inicio

| Campo        | Valores             | Por defecto | Qué hace                                                                                                                                                                                                |
| :----------- | :------------------ | :---------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `featured`   | 1, 2, 3…            | —           | Destacado en el **inicio**, en esa posición. Si ningún proyecto lo tiene, el inicio muestra todos.                                                                                                      |
| `status`     | `live` · `archived` | `live`      | `archived` = ya no está en línea. Etiqueta "Histórico · fuera de línea", bloque desaturado y filtro "Histórico". La página sigue abriéndose, pero sin "Ver sitio en vivo" (los `links` sí se muestran). |
| `archiveUrl` | URL                 | —           | Solo para archivados: botón "Ver archivo ↗" en la ficha (por ejemplo, una copia en web.archive.org).                                                                                                    |

### Otros

| Campo    | Por defecto                                        | Qué hace                                                                       |
| :------- | :------------------------------------------------- | :----------------------------------------------------------------------------- |
| `credit` | `Diseño y desarrollo web por Wilson Yépez / @prywdev` | Línea de crédito al final del texto. Cámbiala en el archivo `en/` para inglés. |

---

## Arte del bloque

Todo el arte se dibuja con el **color de tinta del bloque** (negro o blanco según `color`), para que el mosaico se vea uniforme. Hay tres formas de definir `art`:

### 1. Ilustración incluida (lo más rápido)

```yaml
art: "waves"
```

| Valor    | Qué dibuja                                                          |
| :------- | :------------------------------------------------------------------ |
| `pixel`  | Invasor retro con estrellas                                         |
| `bars`   | Barras comparativas                                                 |
| `shield` | Escudo con órbita                                                   |
| `waves`  | Ondas topográficas                                                  |
| `dots`   | Mapa de puntos con pines                                            |
| `pet`    | Corazones y monedas pixel que suben (pensado como fondo de un logo) |

### 2. Logo en pixel-art escrito como texto (`type: pixels`)

Dibujas el logo con caracteres; cada bloque `- |` es un cuadro de la animación. Ejemplo real: `es/capibaya.mdx`.

```yaml
art:
  type: pixels
  frames:
    - |
      ..####..
      .#+##+#.
      ########
      #.####.#
    - |
      ..####..
      .#+##+#.
      ########
      .#.##.#.
  hold: [6, 1] # opcional: cuántos pasos dura cada cuadro (reposo largo, gesto corto)
  fps: 3 # pasos por segundo (por defecto 4)
  motion: float # movimiento del logo entero
  scale: 0.6 # ancho del logo respecto al área de arte (0.1–1)
  backdrop: pet # opcional: una ilustración incluida detrás, a media opacidad
```

| Carácter      | Píxel                                                                         |
| :------------ | :---------------------------------------------------------------------------- |
| `#`           | sólido (tinta)                                                                |
| `+`           | medio tono (45 %)                                                             |
| `-`           | tono claro (18 %): relleno del cuerpo, para dar volumen sin tapar el contorno |
| `.` o espacio | vacío (se ve el color del bloque)                                             |

Consejos:

- Todos los cuadros deben tener el mismo tamaño. Entre 16 y 32 píxeles de ancho se ve bien.
- Los huecos `.` dentro de la figura sirven para ojos, bocas y brillos; `+` para sombras y relieve.
- Para animar, copia el cuadro base y cambia pocos píxeles: parpadeo (ojos a una línea), oreja que se mueve, patas alternas. Usa `hold` para que el reposo dure más que el gesto (Capibaya: `hold: [10, 1]`, parpadea cada ~3 s).
- Estilo que mejor funciona: contorno `#`, cuerpo `-`, zonas más oscuras (hocico, sombras) `+`, y huecos `.` para brillos.
- ¿Ya tienes el dibujo en pixel-art (Aseprite, Piskel, una imagen)? Pon el PNG en la raíz y pídele a Claude que lo convierta a texto: detecta la cuadrícula y asigna cada color a `#` `+` `-` `.`. Así se hizo la capibara.

### 3. Logo en SVG o PNG (`type: image`)

```yaml
art:
  type: image
  src: "/images/projects/mi-proyecto/logo.svg" # dentro de public/
  tint: ink # ink = silueta en color de tinta (por defecto) · original = colores del archivo
  motion: pulse
  scale: 0.5
  backdrop: dots
```

- Con `tint: ink` solo importa la forma (canal alfa): usa un SVG o PNG con fondo transparente.
- `pixelated: true` mantiene nítido un PNG pequeño de pixel-art con `tint: original`.

### Movimientos (`motion`)

| Valor   | Efecto                                              |
| :------ | :-------------------------------------------------- |
| `float` | Sube y baja suave (por defecto)                     |
| `bob`   | Rebote corto y rápido                               |
| `sway`  | Balanceo de lado a lado                             |
| `spin`  | Gira lento                                          |
| `pulse` | Late (crece y vuelve)                               |
| `none`  | Quieto (los cuadros de `pixels` se siguen animando) |

Las animaciones se pausan solas fuera de pantalla y se desactivan con "reducir movimiento" del sistema.

### Para desarrolladores: añadir una ilustración incluida

1. Crea `src/components/art/MiArte.astro`: recibe `{ seed }` y devuelve elementos SVG para un lienzo de 400×400 en `currentColor` (copia `Pet.astro` como plantilla; `seeded()` de `art/rand.ts` da aleatorios estables).
2. Añade el nombre a `generativeVariants` en `src/components/art/schema.ts`.
3. Registra el componente en `src/components/art/index.ts`.
4. Si necesitas una animación nueva, añade el token `--animate-*` y su `@keyframes` en `src/styles/global.css`.

---

## Qué va en cada idioma

| Traducir en ambos archivos                            | Basta con escribirlo en uno (el otro lo hereda si lo deja vacío) | Mantener igual en ambos                                     |
| :---------------------------------------------------- | :--------------------------------------------------------------- | :---------------------------------------------------------- |
| `title`, `description`, `role`, `credit`, texto largo | `art`, `featured`, `liveUrl`, `links`, `images`                  | `order`, `year`, `kind`, `color`, `size`, `stack`, `status` |

Escribe `links` o `images` en ambos archivos solo si quieres traducir sus textos (`label`, `caption`).

## Checklist para un proyecto nuevo

1. Crea `es/<nombre>.mdx` y `en/<nombre>.mdx` con la plantilla.
2. Pon un `order` (define la posición en Proyectos y el "Siguiente proyecto").
3. Elige `color`, `art` y `size` (`art` solo en uno de los dos archivos).
4. Si tiene fotos, guárdalas en `public/images/projects/<nombre>/` y lístalas en `images`.
5. Opcional: `featured` para el inicio, `liveUrl` / `links` para enlaces.
6. Revisa con `npm run dev` en `/proyectos/<nombre>` y `/en/projects/<nombre>`.
