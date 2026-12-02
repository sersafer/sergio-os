# Estrategia de Conversión Profesional, SEO Estático, Móvil y OpenGraph (`sergio-os`)

> **Resumen ejecutivo:** `sergio-os` posee una identidad archivística Macintosh System 7 + impreso suizo excepcional, pero su HTML estático inicial (`out/index.html`, 47.526 bytes) omite el contenido de **Systems**, **Experience** y **Mail** al desmontar ventanas cerradas, carece de CV imprimible/descargable y vía rápida de lectura para *recruiters*, oculta el `<h1>` y el retrato en la portada móvil (`<md`), desaprovecha `SKILL_DOMAINS[].summary` y proyecta una tarjeta social oscura desactualizada en `public/og-image.png`. Este documento define la arquitectura, especificación visual, evaluación con la **Rúbrica de 5 criterios** (`PROJECT_SOUL.md` §4.1) y verificación anti-slop (`DESIGN.md`) de los **5 pilares de conversión** para elevar el portfolio sin perder su esencia ni romper la exportación estática de Next.js `16.2.2` (`output: 'export'`).

---

## 1. Diagnóstico del Estado Actual (Post-Paso 0)

Las comprobaciones directas sobre el código actual y el artefacto compilado `out/index.html` revelan seis brechas concretas de conversión, accesibilidad, SEO e identidad de marca:

1. **HTML estático inicial incompleto (`src/app/page.js`, `src/components/os/SergioOS.jsx`, `out/index.html`):**
   - `src/app/page.js:1-5` renderiza únicamente `<SergioOS />` (`"use client"`).
   - `getInitialWindows(1280)` (`SergioOS.jsx:81-94`) abre solo `readme` y `terminal`, dejando `systems`, `experience` y `contact` con `open: false`.
   - Como `SergioOS.jsx:641` ejecuta `if (!win.open) return null;`, los 4 proyectos (`Multi-Channel AI Agent Architecture`, `Autonomous Shift Scheduling`, `ComprisTranquis`, `CityPom`), las entradas completas de `JOURNEY` (`Action Live Madrid`, `Technical Domains`, `Ledger · 3 Records`) y el bloque de contacto (`Open Default Mail Client`) **no existen en absoluto** dentro de `out/index.html` (47.526 bytes).
   - Además, el único `<h1>` de toda la página (`OSApps.jsx:43-50`) vive dentro de `<main className="hidden md:block ...">` (`SergioOS.jsx:549-554`), quedando oculto en viewports móviles para visitantes y rastreadores *mobile-first*.

2. **Ausencia de CV imprimible y descargable (`src/app/globals.css`, `src/components/os/OSApps.jsx`):**
   - No existe aplicación ni vista de currículo en A4, no hay enlace a un PDF descargable en `public/`, `globals.css:1-28` carece de reglas `@media print` / `@page`, y `TerminalApp` (`OSApps.jsx:385-445`) no ofrece comandos `cv` ni `reader`.
   - Si un visitante pulsa `⌘P` / `Ctrl+P` en el navegador, `min-h-[100dvh] md:h-[100dvh] md:overflow-hidden` (`SergioOS.jsx:362`) recorta la impresión al chrome del escritorio en lugar de emitir un documento profesional legible.

3. **Sin vía rápida de lectura ejecutiva (`Quick Reader`):**
   - Un perfil técnico con tiempo disfruta explorando ventanas y terminal, pero un *recruiter* o *engineering manager* con 20 segundos disponibles necesita abrir y recorrer manualmente 4 ventanas distintas para evaluar la candidatura completa.

4. **Brecha en `src/data/portfolio.js` y campos infrautilizados:**
   - `SKILL_DOMAINS` (`portfolio.js:30-65`) define `code`, `title`, `summary` e `items` para `DOM-01`, `DOM-02` y `DOM-03`, pero `ExperienceLedgerApp` (`OSApps.jsx:590-601`) omite `d.summary`.
   - `PROFILE` (`portfolio.js:3-14`) no incluye todavía un campo `summary` ejecutivo independiente (tras la limpieza de campos heredados en Paso 0) ni un campo `github` poblado (`PROJECTS[].github` es `null` en los 4 sistemas). Toda referencia a GitHub debe renderizarse de forma condicional para evitar enlaces rotos.

5. **Portada y navegación móvil (`<md`, `390×844`, `SergioOS.jsx:765-871`):**
   - Cuando `mobileApp === null` (`SergioOS.jsx:802-870`), la cabecera es una nota amarilla `#F5E9AA` con un `<p className="text-sm font-semibold">` (sin `<h1>`, sin `<main>` y sin `profile.webp`).
   - El grid `grid-cols-2 gap-3` mezcla 5 aplicaciones reales con un botón cosmético (`Surface`), sin accesos directos a `Quick Reader`, `CV.pdf`, Email o LinkedIn.
   - Con una app abierta (`mobileApp !== null`, `SergioOS.jsx:766-801`), el contenedor usa `m-3` (`24px` horizontales perdidos en `390px`) y obliga a volver siempre a `← Desktop` para cambiar de ventana.

6. **Desincronización de `public/og-image.png`, `sitemap.xml` y `robots.txt`:**
   - `public/og-image.png` (`1200×630`, 85.597 bytes) muestra un diseño antiguo en fondo negro `#0E0E0E` con diagrama oscuro, incompatible con la paleta clara Putty `#DDDAD0` + Papel `#FAF8F3` + Terracotta `#C24E27` de `DESIGN.md`.
   - `public/sitemap.xml` tiene `<lastmod>2026-11-26</lastmod>` fijo en lugar de generarse automáticamente en cada build mediante `src/app/sitemap.js` y `src/app/robots.js` con `export const dynamic = "force-static"`.
   - `src/app/layout.js:80-98` emite únicamente un nodo JSON-LD `@type: "Person"` sin enlazar `ProfilePage` ni el `ItemList` de `PROJECTS`.

---

## 2. Referentes y Patrones Aplicables

| Referente / Fuente | URL / Referencia | Patrón Extraído y Aplicación a `sergio-os` |
| :--- | :--- | :--- |
| **ryOS (`ryo.lu`)** | [https://ryo.lu](https://ryo.lu) | Convivencia de escritorio manipulable con vistas documentales limpias y controles persistentes en menubar. Inspiración directa para el conmutador `[OS Desktop \| Quick Reader]` sin romper la metáfora del sistema. |
| **Manuales Braun / Dieter Rams & Monografía Suiza** | `DESIGN.md` & `PROJECT_SOUL.md` §4.1 | Composición por retícula estricta, filetes `1px` en tinta `#1C1B18`, numeración monoespaciada (`00 //`, `DOM-01`, `SYS-01`) y un único acento funcional (`#C24E27`). Base del **Dossier A4 imprimible** y **Quick Reader**. |
| **CSS Paged Media (`@page` / `@media print`)** | [MDN `@page`](https://developer.mozilla.org/en-US/docs/Web/CSS/@page) | Definición explícita de `@page { size: A4 portrait; margin: 12mm 14mm; }`, `break-after: avoid` en encabezados y `break-inside: avoid` en bloques para generar un PDF nativo limpio y 100% parseable por sistemas ATS en una sola columna. |
| **Google Search Central (SEO y contenido en pestañas)** | [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) | Evitar volcados artificiales `.sr-only` ocultos permanentemente. El contenido de proyectos, trayectoria y contacto debe vivir en el DOM real conectado a controles visibles (`Quick Reader` y paneles del OS con `hidden` nativo), eliminando cualquier riesgo de *cloaking*. |
| **Next.js 16 Static Exports & Metadata Routes** | `node_modules/next/dist/docs/01-app/02-guides/static-exports.md`, `sitemap.md`, `robots.md`, `image-response.md` | En `output: 'export'`, los Server Components se compilan a HTML estático; `sitemap.js` y `robots.js` exigen `export const dynamic = "force-static"`; y `ImageResponse` (Satori) no soporta CSS Grid ni `.woff2` ni `.webp` directo (límite 500 KB), por lo que conviene pre-renderizar `og-image.png` con Chromium headless en Fase 3. |
| **Estándares Open Graph y Cards Sociales** | [The Open Graph Protocol](https://ogp.me/) · [X Summary Large Image](https://developer.x.com/en/docs/twitter-for-websites/cards/overview/summary-large-image) | Lienzo `1200×630` con zona segura interna `1080×510` (`60px` de margen perimetral), titular de alto contraste legible en miniaturas de `320px` y archivo PNG `< 250 KB` para garantizar previsualización fiable en WhatsApp, LinkedIn y X. |

---

## 3. Especificación Técnica y Visual de los 5 Pilares

> **Regla transversal `DESIGN.md`:** Todas las propuestas emplean exclusivamente Desktop Putty (`#DDDAD0`), Archival Paper (`#FAF8F3`), Window Chrome (`#EFECE3`), India Ink (`#1C1B18`), Terracotta Signal (`#C24E27`), Sticky Note (`#F5E9AA`) y Terminal Charcoal (`#171614`); tipografías `Instrument Serif`, `IBM Plex Sans` e `IBM Plex Mono`; bordes nítidos de `1px` y sombras duras desplazadas.

---

### Pilar 1 — CV Imprimible y Descargable (`CV.pdf` / Dossier A4)

#### A. Arquitectura de Artefacto Nativo + Doble Vía `output: 'export'`
1. **Aplicación nativa `CV.pdf` (`id: "cv"`, título `"CV.pdf — Curriculum"`):**
   - Se añade a `APPS` junto a un icono vectorial artesanal `ResumeSheetIcon` en `src/components/os/OSIcons.jsx` (hoja A4 archivística con esquina doblada, filete superior `#C24E27` y líneas de sección en `#1C1B18`).
   - **Puntos de entrada unificados:**
     - Icono en el escritorio derecho, Dock inferior y grid móvil `2×3`.
     - Botón secundario en `ReadMeApp` (`View / Print CV`) y en la cabecera de `ExperienceLedgerApp` (`Export CV.pdf`).
     - Menubar: `File → Print / Export CV (⌘P)`.
     - Terminal: `cv` (abre la ventana `CV.pdf`), `cv --print` (lanza `window.print()`), `cv --download` (inicia la descarga directa de `/sergio-sanchez-cv.pdf`).
2. **Doble vía 100% compatible con exportación estática:**
   - **Vía 1 — Descarga instantánea (`public/sergio-sanchez-cv.pdf`):** Botón `<a href="/sergio-sanchez-cv.pdf" download="Sergio-Sanchez-Fernandez-CV.pdf">` para que un *recruiter* (especialmente en iOS/Android o desde LinkedIn in-app browser) obtenga en 1 toque un PDF A4 real con capa de texto seleccionable para ATS.
   - **Vía 2 — Impresión en vivo desde datos vivos (`window.print()`):** El botón `Print / Save as PDF` imprime el componente `<PrintableCVDossier data-cv-print-root="true" />`, alimentado directamente por `src/data/portfolio.js` (nunca desincronizado). Durante el build/release en Fase 2, se genera `public/sergio-sanchez-cv.pdf` imprimiendo esa misma vista en A4 con Chromium headless para mantener una única fuente de verdad.

#### B. Estructura Editorial A4 (1 Columna ATS-Friendly) e Integración de `SKILL_DOMAINS[].summary`
El documento sigue un orden lineal estricto de una sola columna para lectura humana en 15 segundos y parseo ATS sin errores de columnas flotantes:

1. **Cabecera del Currículo:**
   - `<h1>` en `Instrument Serif` (`24pt`, `#1C1B18`): `Sergio Sánchez Fernández`.
   - Subtítulo en `IBM Plex Mono` (`9pt`, `#C24E27`, `tracking-[0.12em]`): `NETWORK OPERATIONS & AI SYSTEMS ENGINEER`.
   - Línea de contacto plana en texto seleccionable (`9.5pt`, `#45423B`): `Madrid, Spain · sergio.snchez.fdez@gmail.com · linkedin.com/in/sergiosafer · sersafer.vercel.app` (añadiendo `· github.com/...` solo si `PROFILE.github` está definido).
2. **`01 // PROFILE` (Resumen Ejecutivo):**
   - Bloque de 3 líneas alimentado por un nuevo campo dedicado `PROFILE.summary` en `src/data/portfolio.js` (fuente única compartida con `ReadMeApp`, `Quick Reader` y el JSON-LD del Pilar 3) o utilizando directamente el copy ejecutivo actual de `ReadMeApp` sobre URJC Telematics, Correos Telecom S.A., Cisco IOS, Linux ARM64, OR-Tools y Spec-Driven Development.
3. **`02 // EXPERIENCE & EDUCATION` (`JOURNEY`):**
   - Entradas cronológicas (`Correos Telecom S.A.`, `Rey Juan Carlos University` destacando el TFG de *Spec-Driven Development*, y `Action Live Madrid`) con clase `.cv-entry-block` (`break-inside: avoid`), rol en cursiva `Instrument Serif` o `IBM Plex Sans` semibold, fechas alineadas a la derecha en `IBM Plex Mono` y descripción concisa + tags `/ ...`.
4. **`03 // SELECTED ENGINEERING SYSTEMS` (`PROJECTS`):**
   - Ficha compacta para `SYS-01`..`SYS-04`: `[CODE] Nombre — Entorno`, resumen técnico de 2 líneas, stack en `IBM Plex Mono` y URL live cuando `demo !== null`.
5. **`04 // TECHNICAL DOMAINS` (`SKILL_DOMAINS` + integración de `summary`):**
   - Cada dominio (`DOM-01`, `DOM-02`, `DOM-03`) renderiza:
     - Cabecera mono+sans: `DOM-01 · Infrastructure & Networks`.
     - **Párrafo `d.summary`** en `IBM Plex Sans` (`9.5pt`, `#3B3933`), activando el valor narrativo ya redactado en `src/data/portfolio.js:34-60`.
     - Lista compacta de `d.items` separados por `·` en `IBM Plex Mono` (`8.5pt`).
   - Adicionalmente, `ExperienceLedgerApp` (`OSApps.jsx:590-601`) incorpora `d.summary` bajo cada título de dominio para mantener paridad total entre el escritorio OS, el CV y Quick Reader.

#### C. Reglas Exactas `@media print` en `src/app/globals.css`
```css
@media print {
  @page {
    size: A4 portrait;
    margin: 12mm 14mm;
  }

  html,
  body {
    background: #ffffff !important;
    color: #1c1b18 !important;
    height: auto !important;
    overflow: visible !important;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  /* Ocultar todo el shell interactivo del OS (menubar, escritorio, dock, móvil, quick reader bar) */
  [data-os-chrome="true"] {
    display: none !important;
  }

  /* Renderizar únicamente el dossier A4 en flujo documental normal */
  [data-cv-print-root="true"] {
    display: block !important;
    position: static !important;
    width: 100% !important;
    max-width: none !important;
    margin: 0 !important;
    padding: 0 !important;
    border: 0 !important;
    box-shadow: none !important;
    background: #ffffff !important;
  }

  h1,
  h2,
  h3 {
    break-after: avoid;
    page-break-after: avoid;
  }

  .cv-entry-block {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  a {
    color: #1c1b18 !important;
    text-decoration: none !important;
  }
}
```
*Detalle de implementación:* en pantalla normal, `<PrintableCVDossier data-cv-print-root="true" />` permanece oculto (`hidden print:block`) salvo cuando el usuario abre la ventana `CV.pdf`, evitando duplicar contenido visible y garantizando que `overflow: hidden` del escritorio (`SergioOS.jsx:362`) nunca recorte las páginas A4.

#### D. Evaluación — Rúbrica de 5 Criterios (`PROJECT_SOUL.md` §4.1) & Anti-Slop
| Criterio | Puntuación | Justificación |
| :--- | :---: | :--- |
| 1. Coherencia visual `DESIGN.md` | **5/5** | En pantalla usa `#FAF8F3`, `#EFECE3`, filetes `1px` `#1C1B18`, `#C24E27` e `Instrument Serif` + `IBM Plex Mono`; en papel pasa a `#FFFFFF` puro por legibilidad de impresión. |
| 2. Relevancia narrativa | **5/5** | Resume el puente Teleco/NetOps + Linux ARM64 + OR-Tools + SDD en formato de hoja técnica suiza y da visibilidad por fin a `SKILL_DOMAINS[].summary`. |
| 3. Valor para el visitante | **5/5** | Resuelve la descarga inmediata (`sergio-sanchez-cv.pdf`) y la impresión limpia en A4 en un clic. |
| 4. Viabilidad en Static Export | **5/5** | PDF estático en `public/` + `@media print` cliente sin API Routes ni librerías PDF en el bundle. |
| 5. Claridad inmediata | **5/5** | Accesible desde escritorio, Dock, Menubar, ReadMe, Experience, móvil y Terminal (`cv`). |

- **Control Anti-Slop:** Cero tarjetas redondeadas, cero barras de progreso porcentuales en skills (se mantienen listas técnicas reales y `summary`), cero iconos genéricos en cajas pastel (se usa `ResumeSheetIcon` SVG artesanal).

---

### Pilar 2 — Quick Reader Mode (`#reader`)

#### A. Experiencia Visual (Pliego Editorial Suizo sobre el Escritorio)
**Quick Reader Mode** ofrece una lectura lineal completa de **20 segundos** para visitantes con prisa sin abandonar el universo visual de `sergio-os`:
- **Fondo del lienzo:** Se mantiene el wallpaper activo (`Warm Putty #DDDAD0` por defecto con trama de puntos `5px × 5px`, o `Drafting Grid` / `Olive` / `Graphite`), conservando la sensación física de hoja impresa apoyada sobre la mesa de trabajo.
- **Pliego central (`max-w-[820px] mx-auto my-6 px-6 sm:px-10 py-8`):** Papel archivístico `#FAF8F3` con borde `1px solid #1C1B18` y sombra dura desplazada `5px 5px 0px rgba(28,27,24,0.20)`.
- **Sub-barra de control sticky (`h-9 bg-[#EFECE3] border-b border-[#1C1B18]`):**
  - Izquierda: `[← Return to Desktop OS]` (clic o tecla `Esc`) + ruta mono `/sergio/dossier/quick-reader`.
  - Derecha: `[Download CV.pdf]` + `[Print A4]` + `[Copy Email]`.

#### B. Anatomía en 5 Bloques Escaneables
1. **Bloque `00 // EXECUTIVE HEADER` (5 segundos):**
   - Retrato `profile.webp` (`FIG.01`, marco `#FFFFFF` + borde `1px #1C1B18/25`, `112×148px` desktop / `84×112px` móvil).
   - `<h1>` en `Instrument Serif` (`32px–40px`): `Network Operations &` *`deterministic`* `AI systems.`
   - Indicador `#C24E27`: `■ Open to Junior Roles · Madrid, Spain`.
   - Párrafo ejecutivo (`PROFILE.summary` / copy de `ReadMeApp`).
   - Tira de 4 hechos clave (`Correos Telecom`, `URJC Telematics`, `ARM64 Self-Hosted`, `SDD Thesis`) + acciones primarias (`Download CV.pdf`, `Copy Email`, `LinkedIn ↗`, y `GitHub ↗` condicional).
2. **Bloque `01 // SYSTEMS & ARCHITECTURE` (`PROJECTS`):**
   - Los 4 proyectos (`SYS-01`..`SYS-04`) separados por filetes `1px solid #1C1B18/15`. Cada ficha muestra código, nombre, entorno (`Self-Hosted · ARM64`, etc.), descripción técnica, tags en `IBM Plex Mono`, enlace `Open Live ↗` (si `demo !== null`) y botón `Inspect in Systems Finder →` (que vuelve al OS abriendo la ventana `Systems` en ese proyecto).
3. **Bloque `02 // EXPERIENCE & EDUCATION` (`JOURNEY`):**
   - Lista cronológica `2019 — 2026` con badge `Active` en `#C24E27` y subtítulo en `Instrument Serif` italic.
4. **Bloque `03 // TECHNICAL DOMAINS` (`SKILL_DOMAINS`):**
   - Grid `grid-cols-1 md:grid-cols-3 gap-5` mostrando `d.code`, `d.title`, **`d.summary`** y la lista `d.items`.
5. **Bloque `04 // DIRECT DISPATCH` (`Contact`):**
   - CTA `mailto:${PROFILE.email}?subject=...`, `Copy Address`, `LinkedIn ↗` y `GitHub ↗` condicional.

#### C. Controles de Activación y Sincronización Hash `#reader`
- **Desktop (`md+`):** Conmutador segmentado estilo System 7 en la bandeja derecha de la Menubar (`[OS Desktop | Quick Reader]`, `1px solid #1C1B18`), más entrada en `View → Quick Reader Mode` y atajo `Shift + R` (deshabilitado cuando el foco está en `<input>` o `<textarea>`).
- **Móvil (`<md`):** Botón primario `Quick Reader (20s) →` en la tarjeta de identidad superior y botón compacto `Reader` en la menubar/titlebar móvil.
- **Terminal:** Nuevos comandos `reader` (activa Quick Reader Mode) y `desktop` (regresa al escritorio).
- **Deep-linking sin servidor (`output: 'export'`):**
  - Sincronizado con fragmento URL `#reader` leyendo `window.location.hash === "#reader"` al montar y en el evento `hashchange`.
  - Al conmutar, actualiza la URL con `window.history.replaceState(null, "", nextReader ? "#reader" : "#")` (o `window.location.pathname`).
  - Permite compartir `https://sersafer.vercel.app/#reader` directamente en candidaturas o LinkedIn funcionando en cualquier hosting estático sobre `out/index.html`.

#### D. Evaluación — Rúbrica de 5 Criterios (`PROJECT_SOUL.md` §4.1) & Anti-Slop
| Criterio | Puntuación | Justificación |
| :--- | :---: | :--- |
| 1. Coherencia visual `DESIGN.md` | **5/5** | Papel `#FAF8F3`, Putty `#DDDAD0`, bordes rectos `1px` `#1C1B18`, sombra dura `5px 5px` e `Instrument Serif`. |
| 2. Relevancia narrativa | **5/5** | Expone en un único recorrido Teleco + Correos Telecom + Hermes ARM64 + OR-Tools + TFG SDD, conectado con el OS interactivo. |
| 3. Valor para el visitante | **5/5** | Permite evaluar toda la candidatura en 20 segundos y compartir enlace directo `#reader`. |
| 4. Viabilidad en Static Export | **5/5** | Hash fragment `#reader` + estado cliente puro sobre `out/index.html`. |
| 5. Claridad inmediata | **5/5** | Selector visible en el primer segundo tanto en Menubar desktop como en la cabecera móvil. |

- **Control Anti-Slop:** Sin efectos *blur/glass* sobre el papel, sin degradados de fondo, sin *cards* redondeadas (`rounded-2xl`) dentro del pliego suizo.

---

### Pilar 3 — SEO Indexable en `output: 'export'` (Next.js 16.2.2)

#### A. Solución Estructural sin Cloaking
Para que `out/index.html` contenga el 100% del portfolio indexable de forma legítima ante Googlebot Desktop, Googlebot Smartphone y lectores de pantalla, sin recurrir a volcados `.sr-only` ocultos:

1. **Server Component en `src/app/page.js`:**
   - `src/app/page.js` se mantiene como **Server Component puro** que importa `PROFILE`, `PROJECTS`, `JOURNEY`, `SKILL_DOMAINS` de `@/data/portfolio` y los pasa explícitamente (junto con un slot editorial SSR opcional si se desea renderizado estático directo) a `<SergioOS initialData={...} />`.
   - Confirmado en `node_modules/next/dist/docs/01-app/02-guides/static-exports.md:55-58`: durante `next build` con `output: 'export'`, los Server Components y el render inicial de los Client Components se compilan íntegramente a HTML estático en `out/index.html`.
2. **Ventanas montadas en DOM (`hidden={!win.open}`) en lugar de `return null`:**
   - En `SergioOS.jsx:641`, sustituir `if (!win.open) return null;` por mantener las ventanas documentales (`readme`, `systems`, `experience`, `contact`, `cv`) montadas en el árbol HTML inicial usando el atributo nativo `hidden={!win.open}` y `aria-hidden={!win.open}` (ligado directamente a los botones reales del Dock, iconos de escritorio y menús).
   - De forma equivalente o complementaria, el árbol del **Quick Reader Dossier** (que reúne `PROFILE`, los 4 `PROJECTS`, los 3 `JOURNEY`, los 3 `SKILL_DOMAINS` con `summary` y `Contact`) se renderiza en el DOM inicial con `hidden={!readerMode}` y un fallback `<noscript>` limpio para navegadores sin JavaScript.
   - **Por qué no es cloaking:** Todo el texto presente en `out/index.html` es idéntico al contenido real que el usuario despliega en 1 clic desde el Dock, los iconos o el botón `Quick Reader`.
3. **Regla estricta de `<h1>` único por vista activa:**
   - Nunca renderizar dos `<h1>` visibles simultáneamente ni dejar el único `<h1>` encerrado dentro de `hidden md:block`.
   - En **Desktop (`md+`)**: el `<h1>` activo corresponde a `ReadMeApp` en modo OS, o al bloque `00` de `Quick Reader` cuando `#reader` está activo (en ese estado `ReadMeApp` pasa a `hidden` o usa `<h2>`).
   - En **Móvil (`<md`)**: el `<h1>` reside en la nueva **Tarjeta de Identidad Archivística** de la portada móvil (Pilar 4); si el usuario entra en `ReadMeApp` o activa `#reader` en móvil, ese encabezado principal toma el `<h1>` único visible en pantalla.

#### B. `@graph` JSON-LD en `src/app/layout.js` (Sin Campos Eliminados)
Ampliar `jsonLd` (`src/app/layout.js:80-98`) a un `@graph` estructurado en `Schema.org`, utilizando exclusivamente campos reales y vigentes de `src/data/portfolio.js`:

```js
const EXECUTIVE_SUMMARY =
  PROFILE.summary ||
  "Telecommunications Engineering student at Rey Juan Carlos University (Madrid) and Network Operations Engineer at Correos Telecom S.A., bridging Cisco IOS operations, Linux ARM64 self-hosted AI agent gateways, OR-Tools combinatorial solvers, and Spec-Driven Development.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: `${PROFILE.name} | ${PROFILE.roleTitle}`,
      dateModified: "2026-12-02",
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE.name,
      url: SITE_URL,
      image: `${SITE_URL}/profile.webp`,
      email: `mailto:${PROFILE.email}`,
      jobTitle: PROFILE.roleTitle,
      description: EXECUTIVE_SUMMARY,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Madrid",
        addressCountry: "ES",
      },
      worksFor: { "@type": "Organization", name: "Correos Telecom S.A." },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Rey Juan Carlos University",
      },
      sameAs: [PROFILE.linkedin, PROFILE.github].filter(Boolean),
      knowsAbout: SKILLS,
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#projects`,
      name: "Selected Engineering Systems",
      itemListElement: PROJECTS.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": p.demo ? "SoftwareApplication" : "CreativeWork",
          name: p.name,
          description: p.description,
          keywords: p.tags.join(", "),
          ...(p.demo
            ? { url: p.demo, applicationCategory: "WebApplication" }
            : {}),
          author: { "@id": `${SITE_URL}/#person` },
        },
      })),
    },
  ],
};
```
*Notas críticas:*
- `[PROFILE.linkedin, PROFILE.github].filter(Boolean)` evita emitir valores `null` o `undefined` en `sameAs` mientras `PROFILE.github` no esté configurado.
- Añadir `PROFILE.summary` en `src/data/portfolio.js` permite que tanto `jsonLd` como `ReadMeApp`, `CV.pdf` y `Quick Reader` lean exactamente la misma cadena canónica.

#### C. `src/app/sitemap.js` y `src/app/robots.js` con `force-static`
De acuerdo con `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/01-metadata/sitemap.md` y `robots.md`:
- Reemplazar `public/sitemap.xml` (fecha fija `2026-11-26`) y `public/robots.txt` por convenciones programáticas en `src/app/` declarando **`export const dynamic = "force-static";`** (obligatorio bajo `output: 'export'`):
  - **`src/app/sitemap.js`:**
    ```js
    import { SITE_URL } from "@/data/portfolio";

    export const dynamic = "force-static";

    export default function sitemap() {
      return [
        {
          url: SITE_URL,
          lastModified: new Date(),
          changeFrequency: "monthly",
          priority: 1.0,
        },
      ];
    }
    ```
    *(No incluir fragmentos `#reader` en el XML del sitemap porque los buscadores ignoran fragmentos `#` en sitemaps).*
  - **`src/app/robots.js`:**
    ```js
    import { SITE_URL } from "@/data/portfolio";

    export const dynamic = "force-static";

    export default function robots() {
      return {
        rules: {
          userAgent: "*",
          allow: "/",
        },
        sitemap: `${SITE_URL}/sitemap.xml`,
      };
    }
    ```
- `next build` emitirá automáticamente `out/sitemap.xml` y `out/robots.txt` actualizados en cada compilación.

#### D. Evaluación — Rúbrica de 5 Criterios (`PROJECT_SOUL.md` §4.1) & Anti-Slop
| Criterio | Puntuación | Justificación |
| :--- | :---: | :--- |
| 1. Coherencia visual `DESIGN.md` | **5/5** | Mejora puramente estructural y semántica sin alterar ningún token visual del sistema. |
| 2. Relevancia narrativa | **5/5** | Expone en HTML estático y Schema.org `@graph` toda la propuesta técnica de Sergio (Correos Telecom, URJC, Cisco IOS, Hermes ARM64, OR-Tools, SDD). |
| 3. Valor para el visitante | **5/5** | Indexación real en buscadores, soporte a lectores de pantalla (`<main>`, `<h1>` único, landmarks ARIA) y tarjetas enriquecidas. |
| 4. Viabilidad en Static Export | **5/5** | Verificado contra la documentación oficial de Next.js 16.2.2 incluida en el repositorio (`force-static` + `output: 'export'`). |
| 5. Claridad inmediata | **4/5** | Invisible como interfaz directa, pero verificable al instante en `out/index.html` y validadores de datos estructurados. |

- **Control Anti-Slop:** Cero texto oculto manipulativo (sin *keyword stuffing* ni bloques `.sr-only` gigantes).

---

### Pilar 4 — Mejora Móvil (`<md`, `390×844`)

#### A. Diagnóstico en `390×844`
En el viewport móvil estándar actual (`SergioOS.jsx:765-871`):
1. Falta `<h1>` y `<main>` visibles en la pantalla inicial.
2. `profile.webp` permanece escondido dentro de `ReadMe.md`.
3. No hay botón de `Quick Reader` ni de `CV.pdf` ni acceso rápido a Email/LinkedIn en portada.
4. El grid `2×3` dedica 1 de sus 6 celdas al selector de fondo `Surface`, compitiendo con las aplicaciones reales.
5. Dentro de una app abierta (`mobileApp !== null`), `m-3` reduce el ancho útil y la barra superior `h-9` carece de acceso directo a `Reader` o conmutación rápida entre apps.

#### B. Rediseño Móvil (`<md`, `390×844`) — Especificación Exacta
1. **Tarjeta de Identidad Archivística (`Archival Identity Card`) con `<h1>` y Retrato:**
   - Reemplaza la nota amarilla genérica de la portada móvil (`SergioOS.jsx:804-823`) por una tarjeta en Archival Paper `#FAF8F3`, borde `1px solid #1C1B18` y sombra dura `3px 3px 0px rgba(28,27,24,0.16)`, con cabecera mono superior `#EFECE3` (`SERGIO SANCHEZ · MADRID`) y badge `#C24E27` (`■ OPEN TO JUNIOR ROLES`).
   - **Composición superior (Flex horizontal):**
     - Izquierda: `profile.webp` enmarcado (`56×74px`, `p-1 bg-white border border-[#1C1B18]/25`, etiqueta `FIG.01` debajo).
     - Derecha: **`<h1>` en `Instrument Serif` (`26px`, `leading-[1.06]`, `#1C1B18`)**: `Network Operations &` *`deterministic`* `AI systems.` + subtítulo `IBM Plex Sans` (`12px`, `#45423B`): `Correos Telecom · URJC Telematics · ARM64 & SDD`.
   - **Fila de Conversión Inmediata (`grid-cols-2 gap-2`, `min-h-[44px]` táctil):**
     - Botón primario (`bg-[#1C1B18] text-[#FAF8F3]`): `Quick Reader (20s) →` (activa `#reader`).
     - Botón secundario (`bg-[#EFECE3] border border-[#1C1B18] text-[#1C1B18]`): `CV.pdf` (abre visor/descarga del currículo A4).
   - **Tira de Contacto y Perfiles (`min-h-[40px]`, `IBM Plex Mono` `11px`):**
     - Botón `Copy Email` / `mailto:` y enlace `LinkedIn ↗`, más **enlace condicional a GitHub**:
       ```jsx
       <div className={`grid gap-2 ${PROFILE.github ? "grid-cols-3" : "grid-cols-2"}`}>
         <button type="button" onClick={handleCopyEmail}>...</button>
         <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
         {PROFILE.github ? (
           <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
         ) : null}
       </div>
       ```
       *Garantía de degradación elegante:* como `PROFILE.github` no existe actualmente en `src/data/portfolio.js`, la tira usa exactamente `grid-cols-2` sin huecos ni enlaces muertos; en cuanto se añada `PROFILE.github`, pasa automáticamente a `grid-cols-3`.

2. **Grid Simétrico `2×3` de Aplicaciones Reales + Barra Utilitaria Inferior:**
   - Al incorporar `CV.pdf` (`ResumeSheetIcon`) a `APPS`, el grid `grid-cols-2 gap-2.5` muestra **6 aplicaciones reales** (`ReadMe.md`, `Systems`, `Terminal`, `Experience`, `Mail`, `CV.pdf`) con `min-h-[92px]`, iconos vectoriales `w-9 h-9` y sombra dura `3px 3px 0`.
   - Debajo del grid `2×3`, una **barra compacta de sistema** (`h-10 px-3 bg-[#EFECE3] border border-[#1C1B18] flex items-center justify-between`) aloja el conmutador `Surface: {wallpaper.name}` a la izquierda y `SERGIO · REV 2026` a la derecha, separando la personalización visual de las herramientas profesionales.
   - El antiguo texto guía de `NOTE.TXT` se condensa en un aviso discreto de una línea (`#F5E9AA`, `border border-[#1C1B18]/60`) al pie o plegable para asegurar que la Tarjeta de Identidad + el grid `2×3` entren cómodamente en `390×844` sin *scroll* forzado para ver las apps principales.

3. **Ergonomía de App Abierta (`mobileApp !== null`):**
   - Reducir el margen exterior a `m-1.5` (ganando `12px–16px` de ancho en `390px`), con `h-[calc(100dvh-5.25rem)]` para dejar espacio al dock inferior.
   - **Titlebar móvil (`h-10`, botones con área táctil `>= 40px`):** Izquierda `← Desktop`; Centro etiqueta de app en `#FAF8F3`; Derecha botón rápido `Reader`.
   - **Dock móvil inferior fijo (`h-12`, `pb-[env(safe-area-inset-bottom)]`, `bg-[#EFECE3] border-t border-[#1C1B18]`):** Fila horizontal de las 6 apps con icono `w-5 h-5` + etiqueta corta, resaltando la app activa en `#1C1B18` / `#FAF8F3` para conmutar de `ReadMe` → `Systems` → `Experience` → `CV.pdf` en **1 toque**.

#### C. Evaluación — Rúbrica de 5 Criterios (`PROJECT_SOUL.md` §4.1) & Anti-Slop
| Criterio | Puntuación | Justificación |
| :--- | :---: | :--- |
| 1. Coherencia visual `DESIGN.md` | **5/5** | Traslada System 7 (bordes `1px`, pinstripes, sombras duras, `#FAF8F3`, `#EFECE3`, `#C24E27` e `Instrument Serif`) al formato vertical móvil. |
| 2. Relevancia narrativa | **5/5** | Muestra retrato `FIG.01` y posicionamiento NetOps + IA determinista desde el primer segundo en móvil. |
| 3. Valor para el visitante | **5/5** | CTAs inmediatos de `Quick Reader` y `CV.pdf`, navegación 1-tap en dock móvil y omisión limpia de `github` hasta su alta. |
| 4. Viabilidad en Static Export | **5/5** | CSS responsive puro + `profile.webp` local ya optimizado (`38.436 bytes`). |
| 5. Claridad inmediata | **5/5** | En `390×844` se comprende quién es Sergio, qué hace y cómo contactarle sin abrir ninguna sub-pantalla. |

- **Control Anti-Slop:** Cero burbujas `rounded-full` tipo app iOS moderna, cero degradados ni sombras difusas; toda la tarjeta y dock conservan geometría ortogonal archivística.

---

### Pilar 5 — Especificación de Diseño del Nuevo `public/og-image.png`

> **NOTA DE ALCANCE:** Esta sección define exclusivamente la **especificación visual, geométrica y de pipeline de generación** para `public/og-image.png`. El archivo binario de imagen **no se genera en esta fase de investigación**; su producción queda asignada a la **Fase 3** del roadmap (`PROJECT_SOUL.md` §4.3).

#### A. Diagnóstico de la Imagen Actual
El archivo actual `public/og-image.png` (`1200×630`, 85.597 bytes) utiliza un fondo oscuro `#0E0E0E` con tipografía sans genérica y un diagrama oscuro de una iteración previa del portfolio. Al compartir `https://sersafer.vercel.app` en LinkedIn, X o WhatsApp, la tarjeta proyecta una estética oscura opuesta al escritorio archivístico Putty/Papel de `DESIGN.md`.

#### B. Especificación Exacta por Capas (`1200 × 630 px`)

1. **Lienzo y Zonas Seguras (Safe Zones):**
   - **Dimensiones totales:** `1200 × 630 px` (relación `1.905:1`).
   - **Sangrado perimetral (`60px` en los 4 lados):** Ocupado únicamente por el escritorio Putty stippled, protegiendo contra recortes en `summary_large_image` de X, márgenes de LinkedIn (`1200×627`), superposición del dominio inferior izquierdo y miniaturas cuadradas/compactas de WhatsApp/Slack.
   - **Zona segura crítica (`1080 × 510 px`, rectángulo `x: 60..1140`, `y: 60..570`):** Toda la menubar, la ventana `ReadMe.md`, el titular `Instrument Serif`, el retrato `FIG.01`, el bloque Terminal inferior y los iconos laterales se alojan dentro de este marco seguro.

2. **Composición de Capas (de atrás hacia delante):**
   - **Capa 0 — Escritorio Putty (`1200 × 630`):**
     - Color base `#DDDAD0`.
     - Trama de puntos `rgba(28, 27, 24, 0.13)` con radio `1.5px` en paso de `8px × 8px` (espaciado calculado para evitar artefactos de muaré cuando LinkedIn o WhatsApp reescalan la imagen a `320px` de ancho).
   - **Capa 1 — Columna de Iconos de Escritorio (`x: 1054..1130`, `y: 108..430`, opacidad `85%`):**
     - Miniaturas vectoriales fieles a `src/components/os/OSIcons.jsx` (`ReadMe.md`, `Systems`, `Terminal`, `Experience`) en columna vertical en el margen derecho interior, reforzando la lectura instantánea de *Desktop OS* sin invadir la ventana principal.
   - **Capa 2 — Asomo sin oclusión de `Terminal — zsh (arm64)` (`x: 710..1110`, `y: 538..568` o bloque compacto `x: 710..1110`, `y: 448..566` desplazado por debajo de `ReadMe.md`):**
     - *Regla estricta de cero oclusión:* Si `ReadMe.md` termina en `y = 516` (`y: 106..516`), la esquina de `Terminal` (`#171614`, borde `1.5px solid #1C1B18`, sombra `4px 4px 0 rgba(28,27,24,0.18)`) asoma por debajo y a la derecha en `x: 690..1110`, `y: 454..566` con `z-index` inferior al de `ReadMe.md` (o desplazada en `y: 500..566`), garantizando que **ninguna línea de texto, stack ni el marco `FIG.01` de `ReadMe.md` queden tapados**.
     - Texto visible en `Terminal` (`IBM Plex Mono`, `12px`):
       - Prompt: `sergio@arm64 ~ % ` (`#D97745`) + `ping correos` (`#FAF8F3`)
       - Respuesta: `3 packets transmitted, 0.0% packet loss` (`#C9C4B8`).
   - **Capa 3 — Menubar del OS (`x: 64..1136`, `y: 56..90`, `h: 34px`):**
     - Fondo `#FAF8F3`, borde `1.5px solid #1C1B18`, sombra `3px 3px 0 rgba(28,27,24,0.14)`.
     - Izquierda: `SystemEmblem` (`16×16px`) + `SergioOS` (`IBM Plex Sans` SemiBold `14px`, `#1C1B18`) + `File  View  Apps` (`#57544B`).
     - Derecha: indicador cuadrado `#C24E27` (`8×8px`) + `OPEN TO JUNIOR ROLES` (`IBM Plex Mono` `12px`, `#C24E27`, `font-weight: 600`) + `MADRID · ES` (`#1C1B18`).
   - **Capa 4 — Ventana Protagonista `ReadMe.md — Dossier` (`x: 64..1026`, `y: 106..516`, `962 × 410 px`):**
     - Contenedor: `#FAF8F3`, borde `2px solid #1C1B18`, sombra dura `8px 8px 0px rgba(28,27,24,0.22)`.
     - **Titlebar System 7 (`h: 36px`, `#F3F0E7`, borde inferior `2px solid #1C1B18`):**
       - Líneas *pinstripe* horizontales (`1px` `#1C1B18` al 22% cada `4px`).
       - Botón izquierdo `×` (`16×16px`) y derecho `□` (`16×16px`) en `#FAF8F3` con borde `1.5px solid #1C1B18`.
       - Título centrado sobre pastilla `#FAF8F3` (`px-4`): `ReadMe.md — Dossier` (`IBM Plex Mono` `13px`, `#1C1B18`).
     - **Interior (Padding `30px 38px`, retícula de 2 columnas):**
       - **Columna Izquierda (`~610px`):**
         - Eyebrow (`IBM Plex Mono`, `13px`, `tracking-[0.12em]`, `#757166`): `SERGIO_SANCHEZ // DOSSIER.MD`.
         - **Titular (`Instrument Serif`, `54px`, `line-height: 1.04`, `#1C1B18`):**
           `Network Operations &`
           *`deterministic`* (`italic`, `#C24E27`) `AI systems.`
         - Subtítulo (`IBM Plex Sans`, `18.5px`, `line-height: 1.45`, `#45423B`):
           `Telecommunications Engineering (URJC) · NetOps at Correos Telecom · Self-Hosted Agents & Spec-Driven Dev.`
         - **Tira inferior de credenciales (`border-t border-[#1C1B18]/20 pt-3.5`):**
           `IBM Plex Mono` `13px` `#1C1B18`:
           `CISCO IOS  ·  LINUX ARM64  ·  OR-TOOLS CP-SAT  ·  SDD`
       - **Columna Derecha (`~220px`):**
         - Marco archival `#FFFFFF` (`p-2`, borde `1.5px solid #1C1B18`, sombra `4px 4px 0 rgba(28,27,24,0.14)`) con `public/profile.webp` (`190 × 250 px`, `object-cover object-top`) y pie `FIG.01` / `MADRID · ES` (`IBM Plex Mono`, `11px`, `#757166`).
         - **Armonía cromática:** La beca naranja-terracota de Ingeniería Telemática en `profile.webp` enlaza visualmente con la cursiva *`deterministic`* y el punto de estado en `#C24E27`.

#### C. Pipeline de Build para Fase 3 (`< 250 KB`, Compatible con `output: 'export'`)
- Según `node_modules/next/dist/docs/01-app/03-api-reference/04-functions/image-response.md:49-52`, `ImageResponse` (`next/og` / Satori) solo soporta Flexbox (sin CSS Grid), exige fuentes `.ttf`/`.otf`/`.woff` (excluye `.woff2`), no decodifica `.webp` nativamente e impone un tope de `500 KB` al bundle de función.
- **Solución recomendada en Fase 3:**
  1. Crear un script reproducible `scripts/generate-og.mjs` (ejecutado en pre-build / Fase 3) que renderice una plantilla HTML/CSS dedicada con `Instrument Serif`, `IBM Plex Sans`, `IBM Plex Mono` y `public/profile.webp` embebido mediante **Chromium headless / Playwright** a `1200 × 630 px`.
  2. Optimizar el PNG resultante con `sharp` / `pngquant` por debajo de **`250 KB`** y guardarlo como asset estático en `public/og-image.png`.
  3. En `src/app/layout.js:60-77`, mantener la referencia `/og-image.png` (`1200 × 630`) y actualizar el `alt` a `"SergioOS — Archival desktop portfolio of Sergio Sanchez Fernandez (Network Operations & Deterministic AI Systems)"`. Con `output: 'export'`, Next.js copia `public/og-image.png` directamente a `out/og-image.png` garantizando compatibilidad universal en WhatsApp, LinkedIn, X, Slack y Discord.

#### D. Evaluación — Rúbrica de 5 Criterios (`PROJECT_SOUL.md` §4.1) & Anti-Slop
| Criterio | Puntuación | Justificación |
| :--- | :---: | :--- |
| 1. Coherencia visual `DESIGN.md` | **5/5** | Sustituye la tarjeta negra `#0E0E0E` por Putty `#DDDAD0` + Papel `#FAF8F3` + System 7 pinstripe + Terracotta `#C24E27` + `Instrument Serif`. |
| 2. Relevancia narrativa | **5/5** | Condensa rostro (`FIG.01`), rol (`Correos Telecom · URJC`), posicionamiento y stack (`Cisco IOS · ARM64 · OR-Tools · SDD`). |
| 3. Valor para el visitante | **5/5** | Alinea la vista previa social con la interfaz real que el visitante abrirá, elevando confianza y CTR. |
| 4. Viabilidad en Static Export | **5/5** | Archivo estático pre-renderizado `< 250 KB` copiado a `out/og-image.png`, cero límites runtime de Satori. |
| 5. Claridad inmediata | **5/5** | Titular de `54px`, retrato y ventana System 7 legibles incluso en miniaturas de `320px`. |

- **Control Anti-Slop:** Cero *glows* radiales, cero fondos oscuros genéricos con tarjetas neón, cero tipografías de relleno.

---

## 4. Scorecard Global y Orden de Ejecución (Fases 1–3)

### 4.1 Tabla Comparativa (Rúbrica `PROJECT_SOUL.md` §4.1)

| Pilar | Coherencia `DESIGN.md` | Relevancia Narrativa | Valor Visitante | Viabilidad `output: 'export'` | Claridad (< 3 s) | Total |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **1. CV Imprimible / `CV.pdf`** | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | **25/25** |
| **2. Quick Reader Mode (`#reader`)** | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | **25/25** |
| **3. SEO Indexable en Static Export** | 5/5 | 5/5 | 5/5 | 5/5 | 4/5 | **24/25** |
| **4. Mejora Móvil (`<md`, `390×844`)** | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | **25/25** |
| **5. Diseño `public/og-image.png`** | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | **25/25** |

### 4.2 Secuencia Recomendada de Implementación (Alineada con `PROJECT_SOUL.md` §4.3)

1. **Fase 1 — OS Core, SEO Estático & Portada Móvil:**
   - Añadir `PROFILE.summary` en `src/data/portfolio.js` (y dejar preparada la lectura condicional de `PROFILE.github`).
   - Refactorizar `src/app/page.js` como Server Component con datos/slot editorial, sustituir `if (!win.open) return null` por montaje con `hidden` en ventanas documentales y garantizar un único `<h1>` visible por modo/viewport.
   - Implementar la nueva portada y dock móvil (`<md`, `390×844`) con `Archival Identity Card`, retrato `FIG.01`, CTAs `Quick Reader` y `CV.pdf`, enlace GitHub condicional y grid `2×3` simétrico.
   - Actualizar `src/app/layout.js` con JSON-LD `@graph` y crear `src/app/sitemap.js` + `src/app/robots.js` con `export const dynamic = "force-static"` (retirando los archivos fijos de `public/`).

2. **Fase 2 — Artefactos de Conversión (`Quick Reader` + `CV.pdf`):**
   - Implementar **Quick Reader Mode (`#reader`)**, conmutador en Menubar, comandos `reader`/`desktop` en Terminal y sincronización con `location.hash`.
   - Implementar el componente `<PrintableCVDossier data-cv-print-root="true" />`, la app nativa `CV.pdf` (`ResumeSheetIcon`), las reglas `@media print` (`@page A4 portrait`) en `src/app/globals.css`, comandos `cv` en Terminal, integración de `SKILL_DOMAINS[].summary` en `ExperienceLedgerApp`/`CV.pdf`/`Quick Reader`, y generación del archivo estático `public/sergio-sanchez-cv.pdf`.

3. **Fase 3 — Marca Social (`public/og-image.png`) y Validación Final:**
   - Ejecutar `scripts/generate-og.mjs` con Chromium headless siguiendo la especificación de capas y zona segura `1080×510` del Pilar 5, optimizando `public/og-image.png` por debajo de `250 KB`.
   - Auditar `out/index.html`, `out/sitemap.xml`, `out/robots.txt`, `out/og-image.png` y `out/sergio-sanchez-cv.pdf` tras `npm run lint` y `npm run build`, junto con pruebas visuales en `1440×900`, `1280×720`, `390×844`, modo `@media print` A4 y validadores de tarjetas sociales.
