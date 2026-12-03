# PROJECT_SOUL.md — Auditoría, Alma del Proyecto y Playbook Multi-Agente (`sergio-os`)

> **Propósito de este documento:** Servir como fuente de verdad compartida entre conversaciones, modelos y agentes (tanto de investigación como de implementación) para que cualquiera que trabaje en `sergio-os` entienda exactamente **qué es este proyecto, cuál es su alma, qué funciona, qué falla y cómo elevarlo a una landing page profesional sin perder su identidad**.

---

## 1. El Alma del Proyecto (Identity & North Star)

**SergioOS** no es una plantilla de portfolio ni un CV web genérico: es una **estación de trabajo de escritorio interactiva de estética archivística** para **Sergio Sánchez Fernández** (Estudiante de Ingeniería de Telecomunicaciones / Telemática en la URJC, Network Operations Engineer en Correos Telecom S.A., constructor de arquitecturas de agentes de IA self-hosted y autor de TFG sobre *Spec-Driven Development*).

### 1.1 Metáfora Central y Linaje Estético
El proyecto fusiona cuatro referencias muy concretas:
1. **Macintosh System 7 / Platinum UI:** Ventanas con bordes nítidos de `1px`, barras de título con *pinstripes* horizontales en foco (y planas en segundo plano), sombras duras desplazadas (*hard offset shadows*), menubar superior fija y dock sobrio.
2. **Iconografía de Susan Kare × Diseño Industrial Suizo:** Iconos vectoriales hechos a mano con trazo firme, geometría precisa y sombras planas (`src/components/os/OSIcons.jsx`).
3. **Impreso Editorial Suizo / Monografía Técnica:** Tipografía editorial con contraste entre serif humanista (`Instrument Serif`) para titulares, sans técnica (`IBM Plex Sans`) para prosa/UI y monoespaciada (`IBM Plex Mono`) para rutas, metadatos y terminal.
4. **Espacialidad lúdica tipo `ryo.lu`:** Un escritorio vivo, manipulable, con detalles táctiles (sonido de clic WebAudio, texturas de superficie intercambiables, nota adhesiva y una terminal real que controla las ventanas del propio OS).

### 1.2 Tono Emocional y Posicionamiento
- **Lo que transmite:** Precisión de ingeniería, calma, determinismo, rigor técnico y oficio artesanal. Alguien que entiende tanto infraestructura real (Cisco IOS, Linux ARM64, auditoría de eventos) como sistemas modernos de IA determinista (OR-Tools CP-SAT, Spec-Driven Development, agentes distribuidos).
- **Detalle clave de armonía visual:** El color acento único **Terracotta Signal (`#C24E27`)** no es arbitrario: armoniza directamente con la beca naranja-terracota de Ingeniería Telemática (URJC) del retrato `public/profile.webp`.
- **Objetivo comercial/profesional:** Funcionar como **landing page personal de nivel profesional** (para recruiters técnicos, engineering managers, equipos de infraestructura/IA y clientes potenciales) que combine **factor wow memorable** con **claridad ejecutiva en 5 segundos** y pruebas tangibles de ingeniería.

### 1.3 Reglas Inquebrantables (Guardrails Anti-Slop)
Cualquier agente de investigación o implementación **DEBE** respetar estas reglas (ver también `DESIGN.md`):
- **Paleta estricta:** Putty cálido (`#DDDAD0`), Papel archivístico (`#FAF8F3`), Chrome (`#EFECE3`), Tinta India (`#1C1B18`), Terracotta único (`#C24E27`), Post-it mantequilla (`#F5E9AA`), Terminal carbón cálido (`#171614` con texto `#ECE8DC` y cobre `#D97745`).
- **Tipografía fija:** `Instrument Serif` (titulares editoriales + cursivas), `IBM Plex Sans` (UI/cuerpo), `IBM Plex Mono` (sistema/terminal/etiquetas).
- **Cero "AI Slop":** Prohibido usar glassmorfismo oscuro, *glows* neón/radiales, degradados morados/cian, badges arcoíris de Tailwind, tarjetas `rounded-2xl` genéricas dentro de ventanas OS, o iconos genéricos de Lucide metidos en cajas pastel redondeadas.
- **Autenticidad de interfaz:** Toda nueva feature o artefacto debe sentirse como un **objeto nativo del escritorio archivístico** (un programa, un accesorio de escritorio, un visor técnico, una hoja imprimible o un comando de terminal), nunca como una sección web estándar pegada a la fuerza.

---

## 2. Arquitectura Técnica y Mapa del Código

### 2.1 Stack y Restricciones Técnicas
- **Framework:** Next.js `16.2.2` (App Router) — **Leer `node_modules/next/dist/docs/` ante dudas de API** (regla en `AGENTS.md`).
- **Exportación estática obligatoria:** `next.config.mjs` define `output: 'export'` y `images: { unoptimized: true }`. Todo el sitio se exporta a `out/` (sin Server Actions ni API Routes dinámicas en runtime, salvo que se cambie explícitamente la arquitectura de despliegue).
- **UI & Estilos:** React `19.2.4`, Tailwind CSS `v4` (`@tailwindcss/postcss`, tokens en `src/app/globals.css`), `lucide-react` `1.7.0`.
- **Animación:** Transiciones CSS puras y WebAudio táctil (se eliminó `framer-motion` y `MotionProvider.jsx` en Paso 0 al no tener uso real).
- **Lenguaje:** JavaScript / JSX con alias `@/*` → `./src/*` (`jsconfig.json`).
- **Calidad:** `npm run lint` (`eslint-config-next/core-web-vitals`) y `npm run build` (`output: 'export'`) pasan limpios (0 errores, 0 warnings).
- **Control de versiones:** Repositorio Git inicializado en rama `main` con commit base inicial y commit local de Paso 0.

### 2.2 Inventario de Archivos Clave
| Archivo | Responsabilidad |
| :--- | :--- |
| `DESIGN.md` | Contrato visual: paleta, tipografía y reglas de ventanas/iconos. |
| `src/app/layout.js` | Fuentes Google (`IBM_Plex_Sans`, `IBM_Plex_Mono`, `Instrument_Serif`), SEO metadata, OpenGraph/Twitter, JSON-LD `@graph` (`ProfilePage` + `Person` + `ItemList`) y favicon SVG inline. |
| `src/app/page.js` | Server Component que carga `getPortfolioData("en")`, pasa `initialData` a `<SergioOS />` y renderiza fallback `<noscript>`. |
| `src/app/sitemap.js` / `robots.js` | Rutas de metadatos con `export const dynamic = "force-static"` que generan `out/sitemap.xml` y `out/robots.txt` en cada build. |
| `src/app/globals.css` | Tailwind v4 `@theme inline`, regla `[hidden] { display: none !important; }`, animación de cursor de terminal y hoja de estilos `@media print` A4 (`@page`, `[data-os-chrome="true"]`, `[data-cv-print-root="true"]`, `.cv-entry-block`). |
| `src/data/portfolio.js` | Datos canónicos bilingües `EN`/`ES` (`getPortfolioData(lang)`) con CV completo verificado (§5), idiomas/Cambridge C1, `ENGINEERING_STACK`, `SKILL_DOMAINS[].summary`, `caseStudy`, nodos interactivos `architecture` (`FIG.02`..`FIG.05`), `specContract`, `netopsLayers`, `sddComparison`, `sddContract`, `mailTemplates`, `SYSTEM_COLOPHON`, diagramas ASCII y naming oficial de `SYS-03`/`SYS-04`. |
| `src/components/os/SergioOS.jsx` | Shell del OS: menú desplegable `SergioOS` (`About`, `Control Panel`, `Quick Reader Mode`, `Reset`), menubar con conmutador `[Desktop | Reader]`, `EN|ES`, botón de reapertura de guía y `⌘K`, 4 wallpapers bilingües + sello tipográfico suizo central (`Sergio Sánchez`), entrada inicial con foco (cero ventanas abiertas, velo `bg-[#1C1B18]/52` dejando iluminados el Post-it físico curvado `NOTE.TXT` de solo texto en centro-derecha, flecha SVG dibujada a mano y el icono pulsante `ReadMe.md`/`Léeme.md` hasta la primera interacción), columna de iconos de escritorio (6 apps principales + acceso directo `NetWalk.da`, también en menú `Apps`), barra inferior dinámica de ventanas abiertas/minimizadas (oculta con el escritorio vacío para evitar duplicidad con los iconos), Desk Accessories (`NetOps.mon`, `Thesis.spec`, `About`, `Control Panel`), gestor de ventanas React 19 StrictMode-safe, persistencia `localStorage` (`sergioos.state.v4`), deep-linking `#reader`/`#cv`/`#netwalk`/`#systems/01..04/[overview|arch|spec]`, `<QuickReaderView>`, `<PrintableCVDossier isPrintRoot />` y portada móvil `<md` (grid `2×3` + botón `NetWalk` en barra de utilidades + dock inferior contextual visible solo al abrir una app). |
| `src/components/os/OSApps.jsx` | Aplicaciones principales bilingües: `ReadMeApp` (`<h1>` controlado + accesos a `CV.pdf` y `Thesis.spec`), `SystemsFinderApp` (`01 Overview` / `02 Architecture` / `03 Spec` con tabpanels ARIA `hidden`), `TerminalApp` (`↑/↓`, `Tab`, `netops`, `netwalk`/`stp`, `spec sdd`, `cv`, `reader`, `desktop`, `about`, `control`, `open systems 01..04 [overview|arch|spec]`), `ExperienceLedgerApp` (6 pilares Correos Telecom, `SKILL_DOMAINS[].summary`, idiomas/C1, toolchain y enlaces a `CV.pdf`/`Thesis.spec`), `ContactMailApp` (plantillas editables EN/ES + `Copy Full Draft` + `mailto:` con `subject` y `body`). |
| `src/components/os/NetWalkGame.jsx` | Minijuego retro `NetWalk.da` (*Spanning Tree Router*): generador procedural determinista de árboles de expansión 100 % resolubles (`5×5` y `7×7`), propagación de señal en tiempo real vía BFS iluminando ramas en `#C24E27`, detección de bucles (`LOOP DETECTED`), bloqueo de celdas (clic derecho o modo `Lock`), audio WebAudio sin assets, bilingüe EN/ES y récords en `localStorage` (`sergioos.netwalk.v1`). |
| `src/components/os/ArchitectureDiagram.jsx` | Esquemas vectoriales SVG ortogonales clicables (`FIG.02`..`FIG.05`) con panel inspector inferior (`Role` / `Protocol` / `Guarantee`) y visor de contrato JSON `SpecContractViewer` en `#171614` con copiado. |
| `src/components/os/DeskAccessories.jsx` | Accesorios de escritorio sin ocupar iconos en escritorio/Dock: `NetOpsMonApp` (`SIMULATED TOPOLOGY · LOCAL TELEMETRY`, sonda determinista y salto por capa), `ThesisSpecApp` (comparativa *Vibe Coding vs. SDD* + simulador determinista de Gate `G1..G4`), `AboutSergioOSApp` y `ControlPanelApp`. |
| `src/components/os/CVDossier.jsx` | `<PrintableCVDossier>` (pliego A4 1 columna ATS bilingüe EN/ES sin teléfono, incluyendo `SYS-01`..`SYS-04` con CityPom priorizado sobre ComprisTranquis), `<CVDocumentApp>` (ventana `CV.pdf` con impresión A4 y enlaces a `/sergio-sanchez-cv-en.pdf` y `/sergio-sanchez-cv-es.pdf`) y `<QuickReaderView>` (`#reader`). |
| `src/components/os/OSIcons.jsx` | 11 iconos SVG artesanales (`SystemEmblem` + 6 iconos de apps principales + `NetWalkIcon` + `NetOpsMonIcon`, `ThesisSpecIcon`, `ControlPanelIcon`). |
| `scripts/` | `lib/headless.mjs`, `generate-cv-pdfs.mjs` (imprime la vista `@media print` real de `out/` en `EN` y `ES` vía CDP verificando CityPom antes que Grocery Routing PWA, `B0144981` y ausencia de teléfono) y `generate-og.mjs` (genera `public/og-image.png` `1200×630` archivístico usando fuentes self-hosted de `out/`). |
| `public/` | `profile.webp` (38 KB), `sergio-sanchez-cv-en.pdf` (~227 KB, 2 págs. A4 ATS), `sergio-sanchez-cv-es.pdf` (~238 KB, 2 págs. A4 ATS) y nuevo `og-image.png` (`1200×630`, 137 KB, estética Warm Putty + Archival Paper + Terracotta). |

### 2.3 Aplicaciones Fijas (6 Iconos) y Accesorios de Escritorio
- **6 apps fijas en Escritorio, Dock y Grid Móvil `2×3`:**
  1. **`ReadMe.md — Dossier`** (`ReadMeApp`): Portada editorial con titular serif, bio, acciones (`Browse Systems`, `CV.pdf`, `$ open terminal`, `Copy email`, `Thesis.spec →`), retrato `FIG.01`, epígrafe y 4 datos clave.
  2. **`Systems — Finder`** (`SystemsFinderApp`): Gestor maestro-detalle con pestañas `01 Overview` (`Problem / Decision / Constraints / Outcome`), `02 Architecture` (SVG interactivo ortogonal `FIG.02..FIG.05` + inspector de nodo) y `03 Spec` (contrato JSON copiable en `#171614`).
  3. **`Terminal — zsh (arm64)`** (`TerminalApp`): Shell oscuro cálido interactivo con historial `↑/↓`, `Tab`, y suite completa (`netops`, `spec sdd`, `cv`, `reader`, `desktop`, `about`, `control`, `open systems 01..04 [overview|arch|spec]`, `neofetch`, `cat systems/01..04`, `man sergio`, control de ventanas).
  4. **`Experience — Ledger`** (`ExperienceLedgerApp`): Libro de registro cronológico (Correos Telecom S.A., URJC, Action Live Madrid), `SKILL_DOMAINS[].summary`, idiomas/Cambridge C1 (`B0144981`), toolchain y enlaces directos a `CV.pdf` y `Thesis.spec`.
  5. **`Mail — New Dispatch`** (`ContactMailApp`): Compositor con plantillas editables por rol (`NetOps / Infra`, `AI Systems`, `Collaboration`) en EN/ES, `Copy Full Draft`, `Copy Address`, `LinkedIn` y `mailto:` con `subject` y `body`.
  6. **`CV.pdf — Printable A4 Dossier`** (`CVDocumentApp` + `<PrintableCVDossier>`): Vista previa A4 bilingüe EN/ES (sin teléfono; incluye `SYS-01`..`SYS-04` con `CityPom` en `SYS-03` por encima de `ComprisTranquis` en `SYS-04`), botón `Print / Save A4` (`@media print`) y descarga directa de `/sergio-sanchez-cv-en.pdf` y `/sergio-sanchez-cv-es.pdf`.
- **Accesorios de Escritorio y Modo Lectura (sin añadir iconos al escritorio):**
  - `NetOps.mon` (topología 3 capas `SIMULATED TOPOLOGY · LOCAL TELEMETRY`), `Thesis.spec` (*Vibe Coding vs. SDD* + simulador determinista de Gate), `About SergioOS`, `Control Panel` y `Quick Reader Mode (#reader)`.

---

## 3. Auditoría Completa del Estado Actual

### 3.1 Fortalezas (Lo que funciona muy bien y hay que preservar)
- **Identidad visual extraordinariamente coherente y diferenciadora:** Nada se parece a un portfolio genérico de Next.js. La combinación System 7 + impreso suizo + acento terracotta es memorable desde el primer segundo.
- **Iconografía bespoke de altísima calidad:** `OSIcons.jsx` establece un estándar artesanal claro.
- **Terminal realmente conectada al escritorio:** Ejecutar `open systems` o `wallpaper` y ver reaccionar el OS crea un deleite inmediato.
- **Buen uso de Next.js 16 en imágenes:** `<Image preload ... />` en `ReadMeApp` sigue la nueva convención de Next 16 (reemplazo de `priority`).
- **Base limpia y mantenible:** Código legible, sin dependencias infladas, lint limpio, buena separación de datos en `portfolio.js` y buena adaptación móvil base (`<md`).

### 3.2 Bugs y Deuda Técnica Detectada (Exactos)
1. **[Resuelto en Paso 0]** **Bug de cierre (closure) al reactivar el sonido (`src/components/os/SergioOS.jsx`):** Corregido añadiendo `force = false` a `playClick` y llamando `if (next) playClick(880, true)` al reactivar SFX.
2. **[Resuelto en Fase 3]** **Desincronización total de marca en `public/og-image.png`:** Sustituida mediante `scripts/generate-og.mjs` por una composición archivística `1200×630` (`137 KB`, zona segura `1080×510`) en Warm Putty `#DDDAD0` + Papel `#FAF8F3` + `ReadMe.md` + `profile.webp` (`FIG.01`) + Terracotta `#C24E27` y `alt` actualizado en `src/app/layout.js`.
3. **[Resuelto en Paso 0]** **Log obsoleto en el comando `wallpaper` (`src/components/os/OSApps.jsx`, `SergioOS.jsx`):** `cycleWallpaper()` calcula y devuelve de forma síncrona el nombre de la nueva superficie activa (`→ Switched desktop surface to ${nextSurface}`), eliminando la prop sin uso `wallpaperName`.
4. **[Resuelto en Paso 0]** **Texto confuso en barra de estado de Finder (`src/components/os/OSApps.jsx`):** Actualizado a `{visibleFiles.length} items · Selected: {project.code}`.
5. **[Resuelto en Paso 0]** **Enlace `mailto:` sin asunto pre-rellenado (`src/components/os/OSApps.jsx`, `SergioOS.jsx`):** Añadido `?subject=${encodeURIComponent(mailSubject)}` tanto en `ContactMailApp` como en el fallback `mailto:` de `handleCopyEmail`.
6. **[Resuelto en Paso 0]** **Dependencia muerta en el bundle (`framer-motion`):** Eliminado `MotionProvider.jsx`, des-envuelto `src/app/layout.js` y desinstalado `framer-motion` (eliminando el chunk `MotionConfig` de ~67.6 KB en `out/_next/static/chunks/`).
7. **[Resuelto en Paso 0 — `summary` preservado]** **Código legado sin usar en `src/data/portfolio.js`:** Eliminados `NAV_LINKS`, `SYSTEM_SPECS`, `HERO_PILLARS`, `PROFILE.eyebrow`, `PROFILE.heroHeadline`, `PROFILE.heroDescription`, `PROFILE.contactHeadline`, `PROFILE.firstName`, `PROFILE.lastName`, `PROFILE.copyrightYear`, y conectado `PROFILE.coordinates` en `ReadMeApp`. Se mantiene **`SKILL_DOMAINS[].summary` intacto** para renderizarlo en futuras fases.
8. **[Resuelto en Paso 0]** **Repositorio Git inicializado:** `git init` en rama `main`, con commit base inicial y commit local de Paso 0.

### 3.3 Brechas de UX, Gestor de Ventanas, Accesibilidad y SEO
1. **Colisión inicial de ventanas y solapamiento con `NOTE.TXT`:** `getInitialWindows(1280)` arranca siempre con ancho asumido `1280` sin recalcular al ancho real del cliente tras montar. En portátiles de `1280×720` o `1366×768` (y en pantallas `md` de `768px–1050px`), `ReadMe.md` (`h: 555, x: 40, y: 24`) tapa la nota adhesiva `NOTE.TXT` (`left-10 bottom-6`) o choca con `Terminal` y el dock inferior.
2. **Sin redimensionado de ventanas ni minimizado/WindowShade:** Las ventanas solo se arrastran, cierran y maximizan. Falta el clásico tirador de esquina inferior derecha (resize) y la opción de minimizar al dock (hacer clic en una app activa en el dock hoy solo la re-enfoca en vez de minimizarla o plegarla tipo *WindowShade*).
3. **Sin atajos de teclado ni accesibilidad completa de escritorio:**
   - No hay `Escape` para cerrar menús desplegables o la ventana activa.
   - No hay lanzador rápido (`Cmd/Ctrl + K`).
   - Faltan roles semánticos de ventana/diálogo (`role="dialog"`, `aria-label`), gestión de foco en menús y navegación por teclado en los iconos.
4. **Terminal básica:** Carece de historial de comandos (`↑`/`↓`), autocompletado (`Tab`), cursor parpadeante y comandos profundos de inspección (`cat systems/01`, `neofetch`, `cv`, `theme <id>`, `man sergio`).
5. **Sin deep-linking por URL ni persistencia local:** No se puede compartir un enlace directo a un proyecto o ventana (ej. `#systems/ortools-shift-planner`), ni se guardan las preferencias de wallpaper/sonido en `localStorage`.
6. **SEO / Indexabilidad y Móvil:**
   - Como `SergioOS.jsx` es `"use client"` y al inicio solo abre `readme` y `terminal`, el contenido de `Systems`, `Experience` y `Contact` **no existe en el DOM inicial** (invisible para crawlers que no hacen clic y para visitantes sin JS).
   - En móvil (`<md`), la pantalla inicial no renderiza ningún `<h1>` y oculta el retrato (`profile.webp`) hasta que el usuario entra en `ReadMe.md`.

### 3.4 Brechas de "Landing Page Profesional" (Visión Recruiter / Engineering Manager)
Para pasar de un **proyecto interactivo muy bueno** a una **landing page personal referente en la industria**:
1. **Prueba técnica visual para proyectos privados (`SYS-01` y `SYS-02`):** Los dos proyectos más diferenciadores de Sergio (arquitectura multi-canal Hermes en ARM64 y planificador neuro-simbólico LLM + OR-Tools CP-SAT) tienen `demo: null` y `github: null`, y hoy se presentan solo como un párrafo de texto. Necesitan **artefactos visuales de prueba**: diagramas de arquitectura en estilo editorial suizo/esquemático, casos de estudio estructurados (*Problema → Arquitectura → Restricciones → Impacto*), o micro-simulaciones interactivas (ej. un visor del flujo JSON → CP-SAT o del enrutado del Gateway).
2. **Falta CV descargable / imprimible y enlace a GitHub:** Un recruiter necesita un botón obvio de **CV / Resume** (descargable en PDF o ventana `CV.pdf` con hoja `@media print` impecable) y enlaces verificables (GitHub u otros perfiles técnicos cuando aplique).
3. **Falta vía rápida para visitantes con prisa ("Recruiter / Dossier Mode"):** Un OS interactivo encanta a perfiles técnicos, pero algunos recruiters quieren escanear todo en 20 segundos. Tener un modo opcional **"Reader / Printable Dossier"** (sin abandonar la estética de impreso suizo) o una vista guiada resuelve la fricción sin sacrificar la magia del escritorio.
4. **Artefactos exclusivos del perfil de Sergio:** El escritorio todavía no explota al máximo el diferencial real de Sergio (Telecom + NetOps + IA Determinista + SDD). Añadir 1–3 artefactos/mini-apps profundamente auténticos multiplicará el recuerdo de marca.

---

## 4. Playbook Multi-Agente (Cómo Trabajar las Mejoras)

El flujo objetivo de Sergio se divide en **dos oleadas de agentes/modelos**:
1. **Oleada 1 — Agentes de Investigación (Diseño, Referentes y Artefactos)**
2. **Oleada 2 — Agentes de Implementación (Ingeniería, UI y Verificación)**

### 4.1 Briefing para Agentes de Investigación (Diseño & Artefactos)
Todo agente que investigue diseños parecidos y artefactos compatibles debe seguir este marco:

- **Contexto obligatorio a leer antes de investigar:** `DESIGN.md`, `PROJECT_SOUL.md` y `src/data/portfolio.js`.
- **Referentes recomendados para estudiar patrones (no copiar, destilar):**
  - *Desktop OS Portfolios:* `ryo.lu` (ryOS), Poolsuite / Poolside FM, Macintosh System 7 / Platinum, NeXTSTEP / Plan 9, HyperCard, Classic Mac Desk Accessories (Calculator, Scrapbook, Note Pad, Control Panel, Key Caps).
  - *Editorial & Technical Print:* Manuales técnicos de Dieter Rams / Braun, tipografía suiza, especificaciones RFC/IEEE, catálogos de hardware de Teenage Engineering / Playdate.
  - *Ingeniería & Teleco:* Topologías de red estilo diagrama técnico monocromo + acento único, monitores de telemetría sobrios (`htop` / oscilloscopes en papel o fósforo cálido), fichas técnicas (*datasheets*).
- **Rúbrica de Encaje para cualquier Artefacto Propuesto (Filtro obligatorio):**
  Un artefacto propuesto solo pasa el corte si cumple **los 5 criterios**:
  1. **Coherencia visual 100% `DESIGN.md`:** Funciona en tinta `#1C1B18` + papel `#FAF8F3` + putty `#DDDAD0` + acento único `#C24E27` (o carbón `#171614` para pantallas CRT/terminal). Sin neón ni glassmorfismo.
  2. **Relevancia narrativa:** Refuerza quién es Sergio (Teleco/NetOps, Linux ARM64, Agentes de IA deterministas, OR-Tools, Spec-Driven Development) — no es un juguete desconectado de su perfil.
  3. **Valor para el visitante:** Mejora la credibilidad profesional (pruebas de arquitectura, CV, facilidad de contacto) o el deleite memorable sin estorbar la lectura.
  4. **Viabilidad en Static Export:** Funciona 100% en cliente (`output: 'export'`) con rendimiento excelente y adaptación digna en móvil (`<md`).
  5. **Claridad inmediata:** Se entiende en menos de 3 segundos sin manual de instrucciones.
- **Formato de entrega esperado de los agentes de investigación:**
  Crear un documento en `docs/research/<tema>.md` con:
  - Referentes analizados (URL + qué patrón concreto merece rescatarse).
  - Propuestas de artefactos/mejoras puntuadas con la Rúbrica de 5 criterios.
  - Especificación visual/interactiva (estados, layout desktop/móvil, tokens usados, comandos de terminal asociados).

### 4.2 Ideas Semilla de Artefactos para que Investiguen los Agentes
*(Puntos de partida alineados con el alma actual — a validar, refinar o descartar en investigación)*
- **Diagramas de Arquitectura interactivos en `Systems — Finder`:** Esquemas vectoriales editoriales (SVG interactivos) para `SYS-01` (Gateway ARM64 ↔ Edge Extension ↔ Desktop/Telegram) y `SYS-02` (Natural Language → LLM JSON Spec → Google OR-Tools CP-SAT → Excel/PNG) con pestañas `Overview / Architecture / Spec`.
- **`NetOps.mon` o `SysMonitor` (Desk Accessory):** Pequeño accesorio de escritorio (como los antiguos *Desk Accessories* de Mac OS) que muestra estado de red/arquitectura simulada o telemetría estilizada de las 3 capas (`Infraestructura Cisco` → `Control Plane Linux/SDD` → `Agentes CP-SAT`), clicable para saltar al proyecto correspondiente.
- **`Thesis.spec` / Visor de Spec-Driven Development:** Mini-artefacto o documento en `ReadMe`/Finder que permite comparar interactivamente *Vibe Coding vs. Spec-Driven Development* con un ejemplo real de contrato/spec auditable.
- **`About SergioOS` + `Control Panel`:** Modal clásico desde el menú `SergioOS` (colofón técnico, stack, créditos) y panel de preferencias (wallpaper, sonido, densidad/modo lectura, idioma EN/ES opcional).
- **Hoja `CV.pdf` / Modo Dossier Imprimible:** Una vista o app de currículum en tipografía suiza lista para `window.print()` / descarga PDF, además de un modo **Quick Reader** accesible desde la barra superior para recruiters con prisa.
- **Compositor de Mail interactivo + Copiado inteligente:** Permitir editar asunto/mensaje rápido o elegir plantillas ("Hiring for Junior NetOps/AI", "Technical Collaboration") que generen el `mailto:` completo o copien el borrador.
- **Nuevo `public/og-image.png`:** Rediseño de la tarjeta social mostrando una composición nítida de SergioOS en Putty + Paper + Ventana `ReadMe.md` + Terracotta.

### 4.3 Roadmap Priorizado para Agentes de Implementación
Cuando pasemos a la fase de implementación, ejecutar en fases pequeñas y verificables:

| Fase | Alcance | Criterio de Hecho (DoD) |
| :--- | :--- | :--- |
| **Fase 0 — Higiene y Base *(Completada)*** | Git inicializado (`main`, commit base + commit Paso 0); resueltos los bugs de SFX mute closure, `wallpaper` log, Finder status bar y `mailto:` subject; limpiados exports/campos muertos en `portfolio.js` (manteniendo `SKILL_DOMAINS[].summary`); eliminado `MotionProvider.jsx` y desinstalado `framer-motion`. | `npm run lint` y `npm run build` limpios; 0 bugs base pendientes (salvo `og-image.png` reservado para Fase 3). |
| **Fase 1 — OS Core, i18n, SEO y Móvil *(Completada — Bloque 1)*** | Reestructuración bilingüe EN/ES en `portfolio.js` con CV completo (§5) y naming oficial `SYS-03`/`SYS-04`; selector `EN|ES` en Menubar (`localStorage` + `?lang=es`); geometría adaptativa sin solapamientos en `1280×720` y `1440×900` con `NOTE.TXT` arrastrable bajo Terminal; `Size Box` resize, `WindowShade`, Dock minimize/restore, `Esc`, paleta `Quick Launch (Cmd/Ctrl+K)`, persistencia `localStorage`, deep-linking `#hash` y Terminal avanzada (`↑/↓`, `Tab`, `neofetch`, `cat systems/01..04`, `man sergio`, `spec sdd`, control de ventanas); SEO estático (`page.js` Server Component, montaje `hidden` sin cloaking, `<h1>` único, JSON-LD `@graph`, `sitemap.js`/`robots.js` `force-static`); y rediseño móvil (`<md`, `Archival Identity Card` + `FIG.01` + dock inferior). | `npm run lint` y `npm run build` limpios; `out/index.html`, `out/sitemap.xml` y `out/robots.txt` verificados; listo para revisión visual antes del Bloque 2. |
| **Fase 2 — Artefactos Profesionales *(Completada — Código UI)*** | Presupuesto de 6 iconos fijos (`CV.pdf` + `ResumeSheetIcon`); `Systems — Finder` (`Overview / Architecture / Spec` + SVG interactivos `FIG.02..FIG.05` + JSON Spec); Desk Accessories (`NetOps.mon`, `Thesis.spec`, `About SergioOS`, `Control Panel`) y menú `SergioOS`; `Contact — Mail` con plantillas editables EN/ES + `Copy Full Draft` + `mailto:`; `Experience — Ledger` con `SKILL_DOMAINS[].summary`, idiomas/C1 y enlaces a `CV.pdf`/`Thesis.spec`; `Quick Reader Mode (#reader)`, ventana `CV.pdf` + `<PrintableCVDossier>` + `@media print` A4 (sin teléfono ni `SYS-04`) y suite completa de comandos Terminal. | Cumplimiento 100% `DESIGN.md`, React 19 StrictMode-safe, `npm run lint` y `npm run build` limpios; listo para generación binaria PDF/PNG en Fase 3. |
| **Fase 3 — Binarios PDF/PNG, Marca Social y Lanzamiento *(Completada)*** | Generados `public/sergio-sanchez-cv-en.pdf` y `public/sergio-sanchez-cv-es.pdf` desde la vista `@media print` real (`scripts/generate-cv-pdfs.mjs`, 2 págs. A4 ATS cada uno, sin teléfono ni `SYS-04`), generado el nuevo `public/og-image.png` (`1200×630`, `137 KB`, `<250 KB`, zona segura `1080×510`) con `scripts/generate-og.mjs`, actualizado `alt` OpenGraph/Twitter en `src/app/layout.js` y verificados todos los artefactos en `out/`. | Preview social impecable, PDFs A4 verificados en `out/`, `npm run lint` y `npm run build` limpios. |

### 4.4 Checklist Obligatoria para Agentes de Implementación
Antes de dar por terminada cualquier PR o tarea de implementación:
1. Revisar `DESIGN.md` y confirmar que no se ha introducido ningún patrón anti-slop.
2. Verificar compatibilidad con `output: 'export'` y APIs de Next.js 16 en `node_modules/next/dist/docs/`.
3. Ejecutar `npm run lint` y `npm run build` y confirmar salida sin errores.
4. Verificar visualmente tanto Desktop (`1280×720` y `1440×900`) como Mobile (`390×844`).
5. Mantener `PROJECT_SOUL.md` actualizado si cambia el inventario de apps, artefactos o decisiones de arquitectura.

---

## 5. Fuente Canónica del CV Completo (Datos Verificados)

> Extraído del CV oficial adjuntado por Sergio. **Privacidad:** el número de teléfono personal aparece en el PDF privado pero **NO debe publicarse en el sitio web ni en el repositorio** salvo autorización explícita.

### 5.1 Perfil y Filosofía de Ingeniería
- **Nombre completo:** Sergio Sánchez Fernández
- **Contacto público:** `sergio.snchez.fdez@gmail.com` · `https://sersafer.vercel.app` · `https://www.linkedin.com/in/sergiosafer`
- **Posicionamiento:** Estudiante en la recta final de Ingeniería de Telecomunicaciones (especialidad en Telemática, URJC) con experiencia en operativa técnica de infraestructura de red, auditoría de datos y automatización con scripting y flujos asistidos por IA. Diseña y mantiene arquitecturas propias de agentes autónomos auto-alojados en Linux (persistencia de estado, *tool calling*, conectividad multi-canal) y desarrolla su TFG en **Spec-Driven Development (SDD)** con agentes de IA.
- **Filosofía personal:** *"Entiendo la ingeniería como la capacidad de resolver problemas de forma colaborativa y eficiente, conectando redes, sistemas y código."*

### 5.2 Experiencia Laboral (Detalle Completo — Títulos Oficiales de la Web)
1. **Network Operations Engineer (Intern) — Correos Telecom, S.A.** (`06/2026 – present`, Madrid) *(título oficial confirmado por Sergio: mantener versión web con `(Intern)`)*
   - **Infraestructura Cisco:** Desarrollo y despliegue de scripts sobre Cisco IOS para parametrización, mantenimiento y optimización de tareas en routers de red.
   - **Operaciones y Ticketing:** Diagnóstico y resolución de incidencias de red mediante la plataforma **POST**, analizando rendimiento de enlaces y aplicando medidas correctivas para asegurar continuidad de servicio.
   - **Auditoría y aprovisionamiento:** Auditorías técnicas periódicas cotejando configuración real del equipamiento con sistemas de gestión, corrigiendo discrepancias en inventario y aprovisionamiento de servicios.
   - **Automatización de datos (Airtable + IA):** Scripts y flujos automatizados con apoyo de IA para depurar bases de datos operativas, corregir registros y agilizar consultas internas.
   - **Ciberseguridad preventiva:** Monitorización básica de logs de eventos para detectar anomalías, revisión periódica de privilegios de usuario y verificación de cumplimiento de políticas de seguridad.
   - **Documentación técnica:** Elaboración y mantenimiento continuo de esquemas de red, guías metodológicas para el equipo e informes de estado del servicio.
2. **Operations Coordinator — Action Live Madrid** (`08/2023 – 06/2026`, Madrid / Navalcarnero) *(título oficial confirmado por Sergio: mantener versión web `Operations Coordinator`)*
   - Dinamización y seguridad de actividades en entornos de ocio experiencial (eventos, grupos escolares, empresas).
   - Gestión de grupos y coordinación con equipo de monitores y supervisores.
   - Adaptación de actividades a distintos perfiles (niños, adolescentes, adultos) y resolución de incidencias en tiempo real.

### 5.3 Formación, Idiomas y Certificaciones *(faltan actualmente en `portfolio.js`)*
- **Educación:** Grado en Ingeniería de Telecomunicaciones con especialidad en Telemática — **Universidad Rey Juan Carlos (URJC)** (`2019 – present`).
- **Idiomas:**
  - **Español:** Nativo (100%).
  - **Inglés:** Nivel avanzado / profesional (90%, certificado CEFR C1).
- **Certificación:** **Cambridge English — Level 2 Certificate in ESOL International (First) - Grade A (CEFR Level C1)**, emitido en `06/2019`, ref. `B0144981`.

### 5.4 Inventario Completo de Skills y Lenguajes del CV
- **Lenguajes y tecnologías concretas:** `Python`, `TypeScript`, `React.js`, `Next.js`, `Three.js`, `Web Audio API`, `Tailwind CSS`, `Cisco IOS`, `Linux`, `C`, `C++`, `Go`, `SQL`, `MATLAB`, `Airtable`, `Vite 5`, `Vitest`, `React Testing Library`, `Vercel CI/CD`, `Google OR-Tools (CP-SAT)`, `openpyxl`, `Pillow`, `Hermes Agent`.
- **Competencias de ingeniería:** Agentes de IA, Automatización, Spec-Driven Development (SDD), Scripting de bases de datos, Inteligencia artificial, Ciberseguridad, Desarrollo Full Stack, Ingeniería de Prompts, Ingeniería de Sistemas, Resolución de incidencias, Documentación técnica, Arquitectura de redes, Protocolos de comunicación, Sistemas distribuidos, Arquitectura cliente-servidor *(+ Primeros auxilios como formación complementaria)*.

### 5.5 Detalles Técnicos Adicionales de Proyectos (para Casos de Estudio / Diagramas)
- **`SYS-01` — Arquitectura Distribuida de Agente IA Multi-Canal (Self-Hosted):**
  - Linux ARM64 (Hetzner Cloud), `Hermes Agent` (open-source), servicios en segundo plano, aislamiento de entorno, Gateway remoto como plano de control único para sesiones y memoria persistente.
  - Orquestación agéntica (*tool calling*), enrutamiento mediante SDK y *skills* modulares.
  - Servidor API con políticas CORS controladas para ingesta de contexto web en tiempo real desde extensión de **Microsoft Edge**.
  - Sincronización multi-cliente entre app de escritorio local conectada al Gateway y bot de **Telegram** como respaldo móvil cuando el equipo local está desconectado.
- **`SYS-02` — Agente Autónomo de Planificación de Turnos (LLM + OR-Tools CP-SAT):**
  - VPS Linux (escritorio + Telegram), cuadrantes semanales automáticos para equipo de **10 personas** desde lenguaje natural.
  - Arquitectura neuro-simbólica: LLM extrae/valida JSON (disponibilidades, festivos, vacaciones, turnos fijos) → solver **Google OR-Tools CP-SAT** elimina alucinaciones aritméticas.
  - Optimización multiobjetivo: **restricciones duras** (cobertura, descansos, cierres consecutivos, elegibilidad y perfiles) + **>10 reglas blandas ponderadas** (rotaciones de fines de semana y cierres, balance horario mensual prorrateado, prioridad de horas extra/aperturas).
  - Flujo *human-in-the-loop*: historial persistente, archivado automático por retención, edición quirúrgica de borradores con auditoría de conflictos sin recalcular turnos no afectados, exportación automática a **Excel (`.xlsx`)** e **imagen (`.png`)**.
- **`SYS-03` — CityPom — Procedural 3D Pomodoro Diorama (`03_citypom_diorama.3d`, demo: `https://citypom.vercel.app`, repo: `https://github.com/sersafer/citypom`):**
  - Renovado completamente a v2: diorama 3D Pomodoro interactivo en **Next.js 16 + React 19 + TypeScript 5 + Three.js (`0.187`)** con geometría 3D y texturas Canvas 100% procedurales (cero assets 3D externos).
  - 4 niveles de enfoque sin deriva (`15m`/`25m`/`50m`/`90m` + Vista Rápida), **40 barrios europeos procedurales 1:500** (10/nivel con rarezas y suerte por racha `2×/4×/6×`), isla flotante expansible (`3×3 → 5×5 → 7×7`) y restauración de ruinas (*Second Bloom*).
  - Motor de topología por sockets `N/E/S/W` (avenidas, canales continuos, puentes de piedra, cul-de-sacs y cascadas en acantilado), **11 sinergias urbanas** con arcos 3D en vivo, **12 Cartas del Concejo**, **4 estaciones con clima 3D**, sintetizador **Web Audio API** sin dependencias, Atlas multi-isla (hasta 5 islas en `localStorage` v4 con migración), **Print Studio PNG `1600×1120`** e i18n `ES`/`EN`.
  - **Priorizado por encima de ComprisTranquis** en `Systems — Finder`, `Quick Reader`, `CV.pdf` y ambos PDFs descargables (`EN`/`ES`).
- **`SYS-04` — Local-First Grocery Routing PWA (`04_grocery_routing.pwa`, demo: `https://compristranquis.vercel.app`):**
  - PWA compacta mobile-first: **+750 productos en 21 pasillos**, solo muestra zonas con artículos pendientes.
  - Local-First (`window.localStorage`, latencia cero), motor determinista de clasificación lingüística NFD con aprendizaje adaptativo, pruebas con **Vitest** y **React Testing Library**, despliegue con **Vercel CI/CD**.

### 5.6 Decisiones Editoriales Confirmadas por Sergio
- **Títulos laborales oficiales:** Mantener la versión web (`Network Operations Engineer (Intern)` y `Operations Coordinator`).
- **Teléfono:** Mantenerlo **fuera** de la web pública y del CV público/imprimible.
- **Visibilidad y prioridad de `SYS-03` (`CityPom`) y `SYS-04` (`ComprisTranquis`):**
  - Ambos incluidos en `Systems — Finder`, `Quick Reader`, `CV.pdf` y los PDFs descargables (`EN`/`ES`), con **CityPom priorizado en `SYS-03`** por encima de **ComprisTranquis en `SYS-04`** (proyecto más pequeño).
- **Naming oficial de `SYS-03` y `SYS-04`:**
  - `SYS-03`: **CityPom — Procedural 3D Pomodoro Diorama** (`03_citypom_diorama.3d`), URL `https://citypom.vercel.app`, repo `https://github.com/sersafer/citypom`.
  - `SYS-04`: **Local-First Grocery Routing PWA** (`04_grocery_routing.pwa`), URL `https://compristranquis.vercel.app`.

---

## 6. Especificación Aprobada de Producto (Decisiones Cerradas)

> Consenso cerrado tras analizar `docs/research/`, el CV completo de Sergio y la entrevista de diseño (`/grill-me`). Cualquier `/plan` o `/teamwork` de implementación debe seguir exactamente estas decisiones sin volver a abrirlas.

1. **Arquitectura de Aplicaciones, Acceso Directo `NetWalk.da` y Barra Inferior Dinámica:**
   - **6 apps principales** (`ReadMe.md`, `Systems`, `Terminal`, `Experience`, `Mail`, `CV.pdf`) en el Grid Móvil `2×3` y el conmutador móvil en-app, más el acceso directo **`NetWalk.da`** (minijuego retro *Spanning Tree*) en la columna de iconos de escritorio, el menú `Apps` de la menubar, `⌘K`, Terminal (`netwalk`/`stp`) y la barra de utilidades móvil.
   - **Barra inferior dinámica (cero duplicación con el escritorio):** En desktop (`md+`) permanece oculta cuando el escritorio está vacío y solo aparece con las **ventanas abiertas o minimizadas** (incluyendo apps y Desk Accessories como `NetWalk.da`, `NetOps.mon`, `Thesis.spec`, `About` y `Control Panel`). En móvil (`<md`), se oculta en la portada para no repetir el grid `2×3` y aparece únicamente al tener una app abierta.
   - **Desk Accessories y utilidades sin saturar el escritorio:** `NetOps.mon` (topología 3 capas), `Thesis.spec` (visor TFG *Vibe Coding vs. SDD* + simulador de Gate), `About SergioOS` y `Control Panel` — accesibles desde menús `SergioOS` / `Apps`, enlaces contextuales en `ReadMe`/`Experience`, paleta `Cmd/Ctrl+K` y comandos de Terminal.
   - **`Quick Reader Mode (#reader)`:** Conmutador en Menubar desktop, CTA principal en portada móvil y comandos `reader` / `desktop` en Terminal.
2. **Soporte Bilingüe Completo (`EN` / `ES`):**
   - **EN por defecto** en el HTML estático inicial (`out/index.html`, óptimo para SEO internacional y recruiters tech).
   - Selector visible **`EN | ES`** en Menubar y Control Panel, persistido en `localStorage` y compatible con enlaces compartibles (`?lang=es` / hash).
   - Cambia interfaz, `ReadMe.md`, `Systems`, `Experience`, `Mail`, `NetOps.mon`, `Thesis.spec`, `Quick Reader` y `CV.pdf`. Los comandos de Terminal se mantienen en inglés estándar.
3. **Estrategia de `CV.pdf` (Doble Vía Bilingüe):**
   - Ventana `CV.pdf` alimentada por `portfolio.js` con hoja A4 `@media print` (`window.print()`) en el idioma activo (`EN` o `ES`), integrando Cambridge C1 (`B0144981`), idiomas, los 6 pilares de Correos Telecom, stack completo (`C`, `C++`, `Go`, `SQL`, `MATLAB`, etc.) y `SKILL_DOMAINS[].summary`.
   - Descarga directa en 1 clic de PDFs estáticos pre-generados desde esa misma vista suiza: `public/sergio-sanchez-cv-en.pdf` y `public/sergio-sanchez-cv-es.pdf` (sin teléfono; incluye los 4 sistemas con `CityPom` en `SYS-03` por encima de `ComprisTranquis` en `SYS-04`).
4. **Geometría Desktop (`1280×720` y `1440×900`), Sello Editorial Central y Post-it `NOTE.TXT` + Flecha:**
   - El fondo del escritorio incorpora un sello tipográfico suizo centrado (`Sergio Sánchez` en `Instrument Serif` + subtítulo bilingüe en `IBM Plex Mono`) que da presencia al escritorio incluso sin ventanas abiertas.
   - En carga inicial desktop, todas las ventanas arrancan cerradas bajo un velo oscuro (`bg-[#1C1B18]/52`, `pointer-events-none`) que deja iluminados únicamente el Post-it físico curvado `NOTE.TXT` (solo texto, situado en la zona superior centro-derecha junto a los iconos), una flecha SVG dibujada a mano que conecta el Post-it con el icono pulsante `ReadMe.md`/`Léeme.md` (`os-start-beacon` + sello `START`/`EMPIEZA`). Al abrir `ReadMe.md` o cualquier app, el velo, la flecha y el resaltado desaparecen automáticamente y `ReadMe.md` se abre en el lado izquierdo con `0 px` de solapamiento respecto a `NOTE.TXT` en `≥1024px`. En móvil (`<md`), el mismo Post-it de solo texto se sitúa sobre el grid `2×3` atenuando las 5 tarjetas secundarias hasta el primer toque.
   - Localización ES completa en iconos de escritorio, dock inferior, grid/dock móvil, superficies (`WALLPAPERS`), colofón y barras de estado (`Léeme.md`/`Léeme`, `Sistemas`, `Terminal`, `Experiencia`/`Historial`, `Correo`, `CV.pdf`, `Tesis.spec`), manteniendo los comandos CLI de Terminal en inglés estándar (`open systems`, `lang es`).
5. **OS Core Completo y Terminal Avanzada:**
   - Redimensionado de ventanas (*Size Box* diagonal inferior derecho), *WindowShade* (enrollar a titlebar), clic en Dock sobre ventana activa para minimizar/restaurar, atajos `Esc` y paleta `Quick Launch (Cmd/Ctrl+K)`, persistencia en `localStorage` y deep-linking por hash (`#reader`, `#systems/02/arch`, `#cv`).
   - Terminal con historial `↑/↓`, autocompletado `Tab`, cursor bloque cobre `#D97745` y suite completa (`neofetch`, `cat systems/01..04` con diagramas ASCII `<=72` cols, `man sergio`, `netops`, `spec sdd`, `cv`, `reader`, `desktop`, `theme <id>`, `sfx <on|off>`, `about`, `ls windows`, `tile`, `reset`, `shade`, `focus`).
6. **Canales Externos y Convenciones Reconciliadas:**
   - **GitHub:** Omitido en interfaz por ahora, renderizado condicionalmente (`PROFILE.github ? ... : null`) para activarlo en 1 línea en el futuro. Teléfono fuera de web y PDFs públicos.
   - **Numeración de figuras:** `FIG.01` reservado al retrato (`profile.webp`); los esquemas de arquitectura de `Systems — Finder` usan **`FIG.02` (`SYS-01`) a `FIG.05` (`SYS-04`)** para evitar colisiones.
7. **Cadencia de Ejecución Aprobada (2 Bloques Revisables):**
   - **Bloque 1 — Fase 1 (Base, i18n, OS Core, SEO y Móvil):** Reestructuración bilingüe EN/ES de `portfolio.js` con el CV completo + naming `SYS-03`/`SYS-04`, OS Core completo (`Size Box`, `WindowShade`, Dock toggle, `Cmd/Ctrl+K`, `NOTE.TXT` arrastrable bajo `Terminal`, `localStorage`, deep-linking, Terminal mejorada), SEO estático (`page.js` Server Component, montaje `hidden` sin cloaking, `<h1>` único, JSON-LD `@graph`, `sitemap.js`/`robots.js` con `force-static`), y rediseño móvil (`<md`, `390×844` con `Archival Identity Card`, `FIG.01` y dock inferior). **Pausa para revisión visual.**
   - **Bloque 2 — Fase 2 + Fase 3 (Artefactos Profesionales, PDFs y Marca Social):** `Systems — Finder` (`Overview / Architecture / Spec` + SVG interactivos `FIG.02..FIG.05`), `NetOps.mon`, `Thesis.spec`, `About SergioOS` + `Control Panel`, `Contact — Mail` con plantillas + `Copy Full Draft`, `Experience — Ledger` con `SKILL_DOMAINS[].summary` + idiomas/C1, `Quick Reader Mode (#reader)`, ventana `CV.pdf` + `@media print` A4 + generación de `public/sergio-sanchez-cv-en.pdf` y `public/sergio-sanchez-cv-es.pdf`, y generación del nuevo `public/og-image.png` (`1200×630`, `<250 KB`) + verificación final.



