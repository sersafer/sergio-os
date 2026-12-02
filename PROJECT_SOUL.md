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
| `src/app/layout.js` | Fuentes Google (`IBM_Plex_Sans`, `IBM_Plex_Mono`, `Instrument_Serif`), SEO metadata, OpenGraph/Twitter, JSON-LD `Person` y favicon SVG inline. |
| `src/app/page.js` | Punto de entrada; renderiza únicamente `<SergioOS />`. |
| `src/app/globals.css` | Tailwind v4 `@theme inline` y estilos base. |
| `src/data/portfolio.js` | Datos canónicos del perfil, habilidades (`SKILLS`, `SKILL_DOMAINS` con `summary`), experiencia (`JOURNEY`) y 4 proyectos (`PROJECTS`). |
| `src/components/os/SergioOS.jsx` | Shell del OS: menubar, 4 wallpapers, sticky note, iconos de escritorio, gestor de ventanas arrastrables/maximizables, dock inferior, audio WebAudio y layout móvil (`<md`). |
| `src/components/os/OSApps.jsx` | Las 5 aplicaciones internas: `ReadMeApp`, `SystemsFinderApp`, `TerminalApp`, `ExperienceLedgerApp`, `ContactMailApp`. |
| `src/components/os/OSIcons.jsx` | 6 iconos SVG artesanales (`SystemEmblem` + 5 iconos de apps). |
| `public/` | `profile.webp` (38 KB), `og-image.png` (86 KB, **desactualizado** — pendiente Fase 3), `robots.txt`, `sitemap.xml`. |

### 2.3 Las 5 Aplicaciones Actuales
1. **`ReadMe.md — Dossier`** (`ReadMeApp`): Portada editorial con titular serif, bio, 3 acciones (`Browse Systems Folder`, `$ open terminal`, `Copy email`), retrato enmarcado (`FIG.01`), 4 datos clave y barra de estado.
2. **`Systems — Finder`** (`SystemsFinderApp`): Gestor maestro-detalle (`/sergio/systems/{filter}`) con filtros (`All`, `Self-Hosted AI`, `Web Apps`), lista lateral de 4 archivos y panel inspector con descripción, enlace live o badge `Private Host` y stack.
3. **`Terminal — zsh (arm64)`** (`TerminalApp`): Shell oscuro cálido interactivo con comandos reales que controlan el OS (`help`, `whoami`, `ls systems`, `ping correos`, `cat thesis.md`, `skills`, `open <app>`, `wallpaper`, `clear`) y barra de comandos rápidos.
4. **`Experience — Ledger`** (`ExperienceLedgerApp`): Libro de registro cronológico (Correos Telecom S.A., URJC, Action Live Madrid) + bloque de 3 dominios técnicos.
5. **`Mail — New Dispatch`** (`ContactMailApp`): Cabecera de correo (`TO`, `SUBJECT`), mensaje breve y botones (`Open Default Mail Client`, `Copy Address`, `LinkedIn`).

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
2. **Desincronización total de marca en `public/og-image.png` *(abierto para Fase 3)*:** La imagen OpenGraph/Twitter sigue usando una estética oscura antigua (negro + diagrama naranja oscuro) que no coincide en absoluto con la identidad clara archivística de SergioOS. Al compartir el enlace en LinkedIn o WhatsApp se proyecta otra web.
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
| **Fase 1 — OS Core & Ergonomía** | Geometría inicial adaptativa al viewport (sin solapar `NOTE.TXT` ni el dock); resize de ventanas; minimize/WindowShade; `Escape` y `Cmd/Ctrl+K`; historial `↑/↓` y `Tab` en Terminal; deep-linking por URL; persistencia en `localStorage`; accesibilidad ARIA + SEO DOM + mejora de portada móvil (`<h1>` + foto). | Probado en desktop (`1440px`, `1280×720`, `1024px`) y móvil (`390px`), teclado funcional, sin solapamientos iniciales. |
| **Fase 2 — Artefactos Profesionales** | Implementar los artefactos seleccionados tras la investigación (diagramas SVG de arquitectura en `Systems`, casos de estudio estructurados, visor/descarga de CV imprimible, modo Quick Reader, y 1–2 desk accessories emblemáticos). | Cumplimiento 100% `DESIGN.md`; cada proyecto privado demuestra profundidad técnica visual. |
| **Fase 3 — Pulido de Marca y Lanzamiento** | Nuevo `public/og-image.png` coherente con SergioOS; revisión de copy bilingüe o inglés pulido; auditoría de rendimiento/Lighthouse y metadatos finales (`sitemap.xml`, JSON-LD). | Preview social impecable, static export verificado en `out/`, cero regresiones visuales. |

### 4.4 Checklist Obligatoria para Agentes de Implementación
Antes de dar por terminada cualquier PR o tarea de implementación:
1. Revisar `DESIGN.md` y confirmar que no se ha introducido ningún patrón anti-slop.
2. Verificar compatibilidad con `output: 'export'` y APIs de Next.js 16 en `node_modules/next/dist/docs/`.
3. Ejecutar `npm run lint` y `npm run build` y confirmar salida sin errores.
4. Verificar visualmente tanto Desktop (`1280×720` y `1440×900`) como Mobile (`390×844`).
5. Mantener `PROJECT_SOUL.md` actualizado si cambia el inventario de apps, artefactos o decisiones de arquitectura.
