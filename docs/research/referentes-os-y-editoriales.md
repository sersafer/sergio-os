# Referentes OS, Editoriales y de Ingeniería para SergioOS

> **Propósito del documento:** Especificación de diseño, ergonomía e ingeniería visual para evolucionar **SergioOS** hacia una landing page personal de nivel profesional sin diluir su identidad archivística. Todo patrón analizado se filtra contra el contrato visual de `DESIGN.md`, la narrativa profesional de `src/data/portfolio.js` (Telecomunicaciones / NetOps en Correos Telecom S.A., Linux ARM64, IA determinista con Google OR-Tools CP-SAT y *Spec-Driven Development*) y la restricción estricta de exportación estática (`output: 'export'`) en Next.js 16.

---

## Marco Ejecutivo y Anclaje al Sistema Actual

**SergioOS** ya cuenta con una base visual diferenciadora construida sobre siete tokens cerrados (`#DDDAD0`, `#FAF8F3`, `#EFECE3`, `#1C1B18`, `#C24E27`, `#F5E9AA`, `#171614`), tres tipografías con funciones separadas (`Instrument Serif`, `IBM Plex Sans`, `IBM Plex Mono`), iconografía SVG artesanal (`src/components/os/OSIcons.jsx`) y una Terminal conectada directamente al estado del escritorio (`src/components/os/OSApps.jsx`, `src/components/os/SergioOS.jsx`).

La evolución hacia una plataforma de conversión profesional para *recruiters* técnicos y *Engineering Managers* exige resolver dos brechas concretas sin añadir ornamentación web genérica:

1. **Ergonomía de escritorio habitable:** El gestor de ventanas actual soporta arrastre, cierre y maximizado, pero carece de redimensionado (*size box*), plegado (*WindowShade*), minimizado desde el dock y geometría inicial adaptativa a la altura real del viewport (`1280×720` presenta solapamiento entre `ReadMe.md`, `NOTE.TXT` y el borde superior del dock).
2. **Prueba técnica verificable en menos de 3 segundos:** Los dos proyectos más representativos del perfil (`SYS-01` *Multi-Channel AI Agent Architecture* y `SYS-02` *Autonomous Shift Scheduling Agent*) figuran como `Private Host` (`demo: null`, `github: null`). Requieren artefactos visuales de arquitectura y especificaciones técnicas legibles al primer vistazo, inspirados en manuales industriales, datasheets e impresos técnicos.

Este dossier analiza once referentes contrastados en tres categorías, extrae únicamente los patrones compatibles con `DESIGN.md`, documenta sus guardrails anti-slop, los puntúa con la Rúbrica de 5 Criterios de `PROJECT_SOUL.md` §4.1 y define su especificación visual, ergonómica y de terminal para escritorio (`1280×720` / `1440×900`), móvil (`<md`) y exportación estática.

---

## 1. Referentes Analizados (con URLs Verificadas y Patrones Concretos)

### 1.1 Portfolios y Sistemas Operativos de Escritorio

#### `ryo.lu` / `os.ryo.lu` (ryOS)
- **URLs verificadas:** `https://ryo.lu/` · `https://os.ryo.lu/`
- **Esencia visual y UX:** Entorno de escritorio completo en el navegador donde el portfolio *es* el sistema operativo. En lugar de secciones verticales secuenciales, encapsula notas, utilidades, reproductores y exploración de archivos como aplicaciones atómicas independientes que conviven en un mismo plano espacial.
- **Patrones concretos extraíbles:**
  1. **Primitivos modulares (applets de responsabilidad única):** Cada área narrativa o utilidad de Sergio (dossier editorial, explorador de sistemas, terminal de control, cronología profesional, telemetría de capas) opera como una ventana enfocada con estado cliente propio y barra de estado informativa.
  2. **Escritorio habitable con persistencia:** Recordar la superficie activa, estado de sonido y disposición de ventanas en `localStorage` refuerza la sensación de software real frente a una maqueta efímera.
  3. **Alta densidad técnica sin simplificación artificial:** Las ventanas mantienen jerarquía tipográfica editorial y controles compactos pensados para visitantes técnicos acostumbrados a entornos de trabajo reales.
- **Qué NO copiar (Anti-Slop):**
  - Mezclar múltiples pieles de sistema operativo (Mac OS X Aqua, Windows 98/XP) que romperían la unidad archivística de System 7 + impreso suizo.
  - Asistentes conversacionales flotantes intrusivos (estilo *Rover* o burbujas de chat genéricas) sobre las ventanas.
  - Tipografías *pixel art* de mapa de bits en el cromo principal que entren en conflicto con `Instrument Serif` y `IBM Plex`.

#### Poolsuite FM (antes Poolside FM)
- **URL verificada:** `https://poolsuite.net/`
- **Esencia visual y UX:** Estación de audio y revista digital presentada como un escritorio retro ligero donde la interfaz física es el núcleo de la experiencia. Demuestra que una estética OS marcada puede ser inmediata, táctil y rápida sin frameworks pesados.
- **Patrones concretos extraíbles:**
  1. **Tactilidad física en controles:** Botones rectangulares con borde `1px` y depresión física real al pulsar (`active:translate-x-[1px] active:translate-y-[1px]` reduciendo la sombra *offset*), acompañados de clic WebAudio opcional y reversible.
  2. **Conmutación de superficie como dial de instrumento:** Cambiar entre `Warm Putty`, `Drafting Grid`, `Olive Studio` y `Studio Graphite` tratado como ajuste de mesa de trabajo calibrada (menú `View` y `Control Panel`), no como un interruptor genérico *light/dark*.
  3. **Micro-ventanas auxiliares acotadas:** Las utilidades secundarias viven en huellas reducidas para no competir con la ventana de lectura principal.
- **Qué NO copiar (Anti-Slop):**
  - Estética *vaporwave* veraniega, degradados pastel/melocotón o paletas neón.
  - Loops de vídeo en segundo plano que penalizan el peso del bundle estático y la legibilidad del texto.
  - Ruido decorativo o ventanas ornamentales sin función directa para el perfil técnico.

#### Macintosh System 7 / Platinum UI & Classic Desk Accessories (HIG 1992)
- **URL verificada:** `https://archive.org/details/macintoshhumanin0000unse` (*Macintosh Human Interface Guidelines*, Apple / Addison-Wesley, 1992)
- **Esencia visual y UX:** El canon fundacional del escritorio archivístico de SergioOS: contraste inequívoco entre ventana activa e inactiva mediante *pinstripes* horizontales, bordes nítidos de `1px`, barra de menú global superior y accesorios ligeros (*Desk Accessories*, DAs) accesibles sin abandonar el flujo actual.
- **Patrones concretos extraíbles:**
  1. **Gramática completa de manipulación de ventana:**
     - *Close Box* (`×`) a la izquierda y *Zoom Box* (`□`) a la derecha (ya implementados en `SergioOS.jsx:691-718`).
     - *Size Box* en la esquina inferior derecha (tirador rayado diagonal de `14×14px` para redimensionado libre con dimensiones mínimas seguras `minW: 360px`, `minH: 240px`).
     - *WindowShade* (estándar clásico de System 7.5): botón dedicado o doble clic alternativo en la barra de título que enrolla el cuerpo de la ventana dejando únicamente la barra de `32px` visible en su coordenada `(x, y)`, liberando el escritorio debajo sin perder posición ni estado.
  2. **Taxonomía de *Desk Accessories* (DAs):** Pequeñas ventanas no maximizables invocables desde el menú `SergioOS` / `Apps` o `Cmd/Ctrl+K` sin saturar el dock principal:
     - *About SergioOS*: colofón técnico, arquitectura estática y versión del sistema.
     - *Control Panel*: unificador de superficie, audio SFX, modo *Quick Reader* y restablecimiento de layout.
     - *Key Caps*: visor rápido de atajos (`Esc`, `Cmd/Ctrl+K`, `Tab`, `↑/↓` en Terminal) para hacer descubrible la navegación por teclado.
     - *Note Pad* / *Scrapbook*: referencia para evolucionar `NOTE.TXT` o mini-visores secuenciales sin scroll infinito.
  3. **Jerarquía activo/inactivo estricta:** Solo la ventana en primer plano conserva *pinstripes* en `#F3F0E7`, sombra dura `5px 5px 0px rgba(28,27,24,0.20)` y borde sólido `#1C1B18`; las inactivas pasan a barra plana `#E7E3D9` con sombra reducida `2px 2px 0px rgba(28,27,24,0.09)`.
- **Qué NO copiar (Anti-Slop):**
  - Biseles 3D grises embebidos propios de Mac OS 8 Platinum puro (SergioOS exige superficies planas con borde `1px` y sombra *offset* dura).
  - Cuadros de diálogo modales bloqueantes que impidan consultar otra ventana mientras se lee un documento.

#### NeXTSTEP Workspace Manager & Plan 9 from Bell Labs (`rio` / `acme`)
- **URL verificada:** `https://9p.io/plan9/`
- **Esencia visual y UX:** Dos paradigmas de ingeniería de sistemas con enorme densidad operativa. NeXTSTEP institucionalizó las columnas de contexto (*Miller Columns*) donde el usuario nunca pierde su ruta jerárquica; Plan 9 (`rio` y `acme`) demostró que la interfaz gráfica y la línea de comandos pueden operar sobre el mismo espacio de nombres textual.
- **Patrones concretos extraíbles:**
  1. **Rastro de contexto horizontal (*Miller Columns* adaptadas):** En `Systems — Finder`, evolucionar el inspector de 2 paneles (`/sergio/systems/{filter}`) para mantener visible la ruta completa y la columna de archivos mientras se conmuta la vista del proyecto (`Overview | Architecture | Spec`).
  2. **Texto accionable (*Text-as-Interface* estilo `acme`):** Códigos y comandos citados dentro de `ReadMe.md`, `NOTE.TXT` o respuestas de Terminal (`SYS-01`, `SYS-02`, `ping correos`, `cat thesis.md`) pueden actuar como disparadores clicables que enfocan la ficha correspondiente o ejecutan el comando en `TerminalApp`.
  3. **Control programático del gestor de ventanas (estilo `rio` / `9P`):** Extender la integración existente (`open <app>`, `wallpaper`) para que la Terminal pueda consultar y operar ventanas (`ls windows`, `tile`, `shade <app>`, `focus <app>`, `open systems/02`).
- **Qué NO copiar (Anti-Slop):**
  - Eliminación total de iconos o cromo de ventana como en `acme` (SergioOS preserva los iconos de `OSIcons.jsx` y las barras System 7).
  - Acordes de ratón de tres botones (*mouse chording*), impracticables en trackpads modernos y dispositivos táctiles.

#### HyperCard (Bill Atkinson / Apple)
- **URL de referencia histórica verificada:** `https://archive.org/details/macintoshhumanin0000unse` (contexto Apple HCI)
- **Esencia visual y UX:** En lugar de documentos interminables de desplazamiento vertical, estructura el conocimiento en **pilas (*Stacks*) de tarjetas (*Cards*)** acotadas sobre un **fondo común (*Background*)** persistente con controles de avance, retroceso e índice visual rápido (`Recent`).
- **Patrones concretos extraíbles:**
  1. **Estructura Card + Background para casos de estudio y móvil (`<md`):** En lugar de bloques densos de prosa en `SYS-01` y `SYS-02`, presentar la arquitectura en tarjetas discretas (`Overview` → `Architecture` → `Constraints & Spec`) bajo una cabecera fija compartida.
  2. **Botones espaciales sobre diagramas:** En los esquemas SVG de arquitectura, convertir los nodos clave (por ejemplo, `Edge Extension`, `ARM64 Gateway`, `CP-SAT Solver`) en zonas interactivas discretas que muestran su contrato técnico al hacer clic o foco de teclado.
  3. **Índice de salto rápido (`Recent` / Launcher):** Un selector rápido (`Cmd/Ctrl+K`) que permita saltar en una pulsación a cualquier aplicación, proyecto o vista de CV sin navegar menús profundos.
- **Qué NO copiar (Anti-Slop):**
  - Lienzos fijos de 512×342 px no responsivos o estética estricta de 1-bit pixelado.
  - Transiciones visuales teatrales (disoluciones, persianas lentas) que retrasen el acceso a la información técnica.

---

### 1.2 Editorial e Impreso Técnico

#### Manuales Técnicos de Dieter Rams / Braun
- **URL verificada:** `https://www.vitsoe.com/us/about/good-design`
- **Esencia visual y UX:** Materialización editorial de *"Less, but better"*: la documentación técnica de Braun comparte el mismo lenguaje que el hardware que describe. Retículas ortogonales estrictas, columnas de lectura limpias, diagramas lineales funcionales y economía cromática absoluta con un único color señalizador.
- **Patrones concretos extraíbles:**
  1. **Acento único de señal funcional:** Reservar `#C24E27` (Terracotta Signal) estrictamente para estados vivos (`Open to Junior Roles`, `Active`, `Open Live`, ruta crítica o nodo seleccionado en un diagrama), manteniendo el resto en tinta `#1C1B18` sobre papel `#FAF8F3`.
  2. **Diagramas lineales sin redundancia decorativa:** Esquemas vectoriales ortogonales con trazos uniformes (`1px`–`1.5px`) y llamadas numeradas (`[1]`, `[2]`, `[3]`) que explican la topología de `SYS-01` y `SYS-02` sin párrafos repetitivos.
  3. **Jerarquía por frecuencia de uso:** Acciones principales visibles en primer plano (`Browse Systems`, `$ open terminal`, `CV / Print`); preferencias secundarias agrupadas en `View` / `Control Panel`.
- **Qué NO copiar (Anti-Slop):**
  - Simulaciones fotorrealistas de diales metálicos, altavoces perforados o hardware Braun literal.
  - Sustituir la identidad tipográfica `Instrument Serif` + `IBM Plex` por imitación de Helvética o Akzidenz-Grotesk.

#### Estilo Tipográfico Internacional Suizo (Josef Müller-Brockmann)
- **Referencia verificada:** Canon editorial del Estilo Internacional Suizo (*Grid Systems in Graphic Design* — retícula matemática, filetes finos, composición asimétrica y pies de figura estructurados).
- **Esencia visual y UX:** Tratar la pantalla como una página de monografía técnica donde la estructura nace de la retícula y de divisores finos, no de cajas contenedoras pesadas. Prioriza el texto alineado a la izquierda (*flush-left, ragged-right*), proporciones claras y pies de figura tratados con precisión tipográfica.
- **Patrones concretos extraíbles:**
  1. **Filetes de `1px` en lugar de tarjetas anidadas:** Separar secciones dentro de `ReadMe.md`, `Experience — Ledger` y `Systems` con líneas `border-t border-[#1C1B18]/15` y `border-b-2 border-[#1C1B18]`, erradicando tarjetas redondeadas con fondos de color.
  2. **Sistema unificado de pies de figura (`FIG.XX`):** Extender el patrón ya presente en `ReadMeApp` (`FIG.01 · MADRID · ES`) a todos los diagramas técnicos (`FIG.02 · HERMES ARM64 GATEWAY`, `FIG.03 · CP-SAT NEURO-SYMBOLIC PIPELINE`).
  3. **Ritmo tipográfico tripartito:** Titulares en `Instrument Serif` (con cursiva `#C24E27` en el término rector), cuerpo en `IBM Plex Sans` (`13.5px`, `leading-[1.7]`) y metadatos/taxonomía en `IBM Plex Mono` (`9.5px–11px`, mayúsculas con `tracking-[0.12em]`).
- **Qué NO copiar (Anti-Slop):**
  - Rigidez de póster impreso que impida adaptar columnas dentro de una ventana redimensionable o en móvil de `390px`.
  - Bloques densos de prosa sin puntos de escaneo en menos de 3 segundos.

#### Especificaciones Técnicas RFC / IETF & IEEE
- **URL verificada:** `https://www.rfc-editor.org/standards`
- **Esencia visual y UX:** Documentos normativos de red y protocolos diseñados para ser inequívocos, auditables y legibles tanto en soporte impreso como en terminal de ancho fijo. Su autoridad visual proviene del bloque inicial de metadatos, la numeración jerárquica explícita y la claridad de sus diagramas de flujo de protocolo.
- **Patrones concretos extraíbles:**
  1. **Cabecera tabular `DOC-ID` en fichas de sistema y tesis SDD:** Encabezado compacto al inicio de cada vista técnica (`DOC: SYS-02 // REV: 2.1 // STATUS: PRODUCTION // HOST: LINUX-VPS`).
  2. **Dualidad Diagrama SVG (GUI Finder) ↔ Diagrama ASCII (Terminal):** El mismo flujo arquitectónico que se muestra en vector limpio dentro de `Systems — Finder` debe poder consultarse en `TerminalApp` mediante `cat systems/01` o `cat systems/02` en formato ASCII estricto (`<= 72` columnas).
  3. **Numeración formal para Spec-Driven Development:** Presentar el flujo SDD y los casos de estudio con secciones numeradas (`1. Context`, `2. Invariants`, `3. Execution Pipeline`, `4. Verification`), reflejando rigor de ingeniería verificable.
- **Qué NO copiar (Anti-Slop):**
  - Muros interminables de texto plano de 72 caracteres sin contraste tipográfico ni saltos visuales.
  - Paginación literal por caracteres *form-feed* o cabeceras repetitivas de página en pantalla.

#### Catálogos y Manuales de Teenage Engineering & Playdate
- **URLs verificadas:** `https://teenage.engineering/guides/op-1` · `https://play.date/`
- **Esencia visual y UX:** Instrumentación contemporánea que combina la disciplina Braun/Suiza con diagramación lúdica de 1-bit y listas de taller. Sus guías transmiten disfrute mecánico sin perder rigor: tablas de líneas finas, etiquetas técnicas precisas y micro-tramas geométricas (*stipple* / *dither*).
- **Patrones concretos extraíbles:**
  1. **Texturas geométricas de mesa de taller:** Aprovechar el lenguaje de tramas ya iniciado en `WALLPAPERS` (`Warm Putty` puntillado y `Drafting Grid`) para separadores técnicos o bloques de diagrama sin añadir sombras difusas.
  2. **Listas tipo ficha calibrada (`KEY ........ VALUE`):** Presentar parámetros operativos o garantías de un sistema en formato tabular monoespaciado delimitado por líneas de `1px`.
  3. **Interacción discreta paso a paso (inspiración *Crank* / selector de etapas):** Controles por pasos discretos —por ejemplo, alternar `Vibe Coding` frente a `Spec-Driven` en el visor de tesis o recorrer fases de resolución en `SYS-02`— que actualizan inmediatamente estado, invariantes y salida.
- **Qué NO copiar (Anti-Slop):**
  - Amarillo saturado característico de Playdate (reservar estrictamente `#F5E9AA` mantequilla para `NOTE.TXT`).
  - Jerga o iconografía de sintetizadores y consolas portátiles ajena a telecomunicaciones e ingeniería de software.

---

### 1.3 Ingeniería y Telecomunicaciones

#### Datasheets Técnicos de Semiconductores y Redes (Texas Instruments / Cisco)
- **URLs verificadas:** `https://www.ti.com/lit/ds/` · Documentación técnica y *datasheets* de hardware Cisco (`cisco.com` — Datasheets & Hardware Installation Guides)
- **Esencia visual y UX:** Las hojas técnicas de TI y Cisco permiten a un ingeniero evaluar viabilidad, topología y límites operativos en cuestión de minutos mediante cuatro piezas invariables: bloque de revisión/identificación, diagrama de bloques funcional, tabla de especificaciones/límites (`Min / Typ / Max` o matriz de puertos) y disposición de capas/interfaces.
- **Patrones concretos extraíbles:**
  1. **Title/Revision Block en `Systems — Finder`:** Bloque superior estructurado con código de sistema (`SYS-01`..`SYS-04`), revisión, plataforma de despliegue y estado operativo verificado.
  2. **Diagramas de topología ortogonal monocromo + acento único:** Nodos rectangulares (`1px solid #1C1B18`, relleno `#FAF8F3` o `#EFECE3`), conexiones ortogonales a 90° con etiquetas de protocolo/interfaz en `IBM Plex Mono` (`HTTPS/CORS`, `Gateway IPC`, `CP-SAT`, `Cisco IOS / POST`) y resaltado exclusivo `#C24E27` para el flujo activo o nodo seleccionado.
  3. **Matriz de Restricciones y Métricas (`Constraint & Metric Matrix`):** Para `SYS-02` (OR-Tools CP-SAT), exponer explícitamente restricciones duras (*Hard Constraints*: cobertura legal, descansos, incompatibilidades) frente a objetivos ponderados (*Soft Rules*) y artefactos de salida (`.xlsx`, `.png`), transformando prosa descriptiva en prueba técnica auditable.
- **Qué NO copiar (Anti-Slop):**
  - Densidad tipográfica microscópica de PDFs multipágina pensados para impresión A4/Letter a 8 pt.
  - Colores corporativos azul Cisco o rojo Texas Instruments fuera de los tokens aprobados.

#### Monitores de Telemetría Sobrios (`htop` + Osciloscopios de Fósforo Cálido)
- **URL verificada:** `https://htop.dev/`
- **Esencia visual y UX:** `htop` es el estándar de legibilidad de estado del sistema en consola gracias a sus barras segmentadas horizontales, árboles jerárquicos (`├─`, `└─`) y barra fija inferior de teclas de función (`F1..F10`). Combinado con la calma visual de un osciloscopio de fósforo cálido —sin *bloom* neón ni distorsión de cristal—, dialoga directamente con `Terminal — zsh (arm64)` (`#171614`, `#ECE8DC`, `#D97745`).
- **Patrones concretos extraíbles:**
  1. **Mini-monitor arquitectónico / `NetOps.mon`:** Accesorio ligero o vista de telemetría que representa en tres capas reales del perfil de Sergio (`L1: Cisco IOS / POST`, `L2: Linux ARM64 / SDD`, `L3: OR-Tools CP-SAT`) el mapa de capacidades y proyectos asociados, con barras segmentadas planas y salto directo a `Experience` o `Systems` al hacer clic.
  2. **Barra inferior de teclas/comandos estilo `htop`:** Evolucionar la tira `QUICK_CMDS` de `TerminalApp` (`OSApps.jsx:480-491`) incorporando estética de teclas funcionales claras (`[1] whoami`, `[2] ls systems`, `[3] cat systems/01`, `[4] ping correos`, etc.) en el pie de la consola.
  3. **Sparklines y medidores deterministas sin *glow*:** Indicadores trazados con `1px` sólido en `#C24E27` (sobre papel) o `#D97745` (sobre `#171614`), evitando gradientes y sombras luminosas.
- **Qué NO copiar (Anti-Slop):**
  - *Text-shadow* neón brillante, líneas *scanline* parpadeantes o marcos CRT curvos artificiales.
  - Métricas falsas decorativas tipo "reactor sci-fi" sin relación con los datos reales de `src/data/portfolio.js`.

---

## 2. Matriz de Traducción a SergioOS (`DESIGN.md` Tokens & Anti-Slop)

Toda incorporación visual o interactiva en SergioOS debe compilar estrictamente a los siete tokens declarados en `DESIGN.md` (`#DDDAD0` *Desktop Putty*, `#FAF8F3` *Archival Paper*, `#EFECE3` *Window Chrome*, `#1C1B18` *India Ink*, `#C24E27` *Terracotta Signal*, `#F5E9AA` *Sticky Note* y `#171614` *Terminal Charcoal* con `#ECE8DC` y `#D97745`) y las tres tipografías del sistema (`IBM Plex Sans`, `IBM Plex Mono`, `Instrument Serif` normal e itálica), bajo exportación estática (`next.config.mjs` con `output: 'export'` e `images: { unoptimized: true }`).

| Referente y Patrón Extraído | Traducción Concreta en SergioOS | Tokens `DESIGN.md` y Reglas de Construcción | Qué Queda Prohibido (Anti-Slop) | Destino Arquitectónico |
| :--- | :--- | :--- | :--- | :--- |
| **System 7 WindowShade, Size Box & Dock Toggle** (HIG 1992) | Doble clic o botón `–` enrolla la ventana a su barra (`32px`); tirador diagonal inferior derecha redimensiona (`minW: 360`, `minH: 240`); clic en dock sobre ventana activa la minimiza/restaura. | Escritorio `#DDDAD0` (*Warm Putty* por defecto); borde `1px solid #1C1B18`; titlebar activa `#F3F0E7` con *pinstripes* y sombra `5px 5px 0px rgba(28,27,24,0.20)`; inactiva `#E7E3D9` plana y sombra `2px 2px 0px rgba(28,27,24,0.09)`. | Biseles 3D grises, esquinas `rounded-2xl`, animaciones elásticas pesadas o librerías de movimiento externas. | `src/components/os/SergioOS.jsx` |
| **Classic Desk Accessories** (`Control Panel`, `About`, `Key Caps`) + `ryo.lu` | Accesorios compactos desde menú `SergioOS`/`Apps` o `Cmd/Ctrl+K`: colofón técnico, preferencias persistentes (superficie, SFX, *Quick Reader*) y guía de atajos. | Superficie `#FAF8F3`, barras `#EFECE3`, nota `#F5E9AA`, acento `#C24E27`, sombra menú/modal `3px 3px 0px rgba(28,27,24,0.18)`, `IBM Plex Sans` / `Mono`. | Múltiples pieles tipo Aqua/XP, chatbots flotantes o iconos Lucide en cajas pastel redondeadas. | `src/components/os/SergioOS.jsx`, módulo DA cliente |
| **NeXTSTEP Context Trail + `acme` Text-as-Interface** | Rastro de ruta constante `/sergio/systems/{filter}/{id}`; menciones a `SYS-01`, `SYS-02` o comandos Terminal clicables desde documentos. | Pill de ruta en `#FAF8F3` con borde `1px solid #1C1B18/20`; interacción hover invertida `#1C1B18` → `#FAF8F3` o señal `#C24E27`. | Eliminar bordes/iconos de ventanas o exigir combinaciones de 3 botones. | `src/components/os/OSApps.jsx` (`SystemsFinderApp`, `ReadMeApp`, `TerminalApp`) |
| **HyperCard Stack/Card + Background** | Casos de estudio (`SYS-01`..`SYS-04`) divididos en pestañas fijas (`Overview \| Architecture \| Spec`) y navegación móvil tipo pila con cabecera fija `← Desktop`. | Fondo `#FAF8F3`, pestaña activa `#1C1B18` con texto `#FAF8F3`, inactiva `#EFECE3`, divisor `1px solid #1C1B18/15`. | Lienzos de tamaño fijo no responsivos o transiciones bitmap lentas. | `SystemsFinderApp`, vista `<md` en `SergioOS.jsx` |
| **Dieter Rams / Braun & Estilo Suizo** | Retícula con filetes `1px`, alineación izquierda, pies `FIG.01..FIG.03`, y uso exclusivo de `#C24E27` para señal activa o acción principal. | Papel `#FAF8F3`, tinta `#1C1B18`, acento único `#C24E27`, `Instrument Serif` (regular + italic), `IBM Plex Sans` + `Mono`. | Badges arcoíris de Tailwind, degradados, tarjetas `rounded-2xl` internas o sombras difusas. | `ReadMeApp`, `ExperienceLedgerApp`, `SystemsFinderApp` |
| **RFC Header Block + TI/Cisco Datasheets** | Bloque `DOC-ID / REV / STATUS`, diagramas SVG ortogonales interactivos en Finder, matriz `Hard/Soft Constraints` y espejo ASCII en Terminal (`cat systems/01`). | SVG inline estático con trazos `1px`–`1.5px` `#1C1B18`, nodos `#FAF8F3` / `#EFECE3`, ruta activa `#C24E27`, etiquetas `IBM Plex Mono`. | PDFs pesados ilegibles, colores corporativos azul Cisco / rojo TI, dependencias de render en servidor. | `SystemsFinderApp`, `TerminalApp`, `src/data/portfolio.js` |
| **Teenage Engineering / Playdate + `htop` / Fósforo Cálido** | Etiquetas `KEY / VALUE`, selector paso a paso SDD (`Vibe Coding ⇄ Spec-Driven`), monitor `NetOps.mon` en barras segmentadas y pie de comandos en Terminal. | Terminal `#171614`, texto `#ECE8DC`, cursor y acento cobre `#D97745`, bordes `white/10`; variantes en papel usan `#FAF8F3` + `#C24E27`. | Glassmorfismo oscuro, *glow* neón radial, *scanlines* parpadeantes o amarillo Playdate saturado. | `TerminalApp`, accesorio `NetOps.mon`, visor SDD |

### Invariantes de Exportación Estática (`output: 'export'`)
- **Cero dependencias de servidor:** Todo estado de ventanas, filtros de Finder, pestañas de arquitectura, historial de Terminal, `localStorage` y *deep-linking* por hash (`#systems/ortools-shift-planner`) se ejecuta 100 % en el navegador tras la exportación a `out/`.
- **Activos vectoriales y tipográficos deterministas:** Los diagramas SVG viven como componentes React declarativos sobre datos de `src/data/portfolio.js`, sin llamadas a APIs externas ni generación dinámica en servidor.
- **Impresión vectorial nativa:** Las vistas editoriales (`CV` / `Quick Reader`) aprovechan `@media print` y `window.print()` para generar PDF nítido desde el cliente.

---

## 3. Evaluación con la Rúbrica de 5 Criterios (`PROJECT_SOUL.md` §4.1)

Escala de evaluación (`1` a `5`) sobre los cinco criterios obligatorios de `PROJECT_SOUL.md` §4.1:
- **C1 — Coherencia visual 100 % `DESIGN.md`:** Tinta `#1C1B18`, papel `#FAF8F3`, putty `#DDDAD0`, cromo `#EFECE3`, terracotta `#C24E27`, carbón `#171614` (`#ECE8DC` / `#D97745`), cero *AI slop*.
- **C2 — Relevancia narrativa:** Refuerza la identidad real de Sergio (Teleco/NetOps, Linux ARM64, IA determinista/OR-Tools, Spec-Driven Development).
- **C3 — Valor para el visitante:** Mejora la credibilidad ante *recruiters* y *Engineering Managers* o aporta interacción memorable sin estorbar la lectura.
- **C4 — Viabilidad en Static Export (`output: 'export'`) y móvil (`<md`):** Ejecución 100 % cliente, rendimiento ligero y adaptación móvil coherente.
- **C5 — Claridad inmediata (`< 3s`):** Propósito y operación comprensibles en menos de tres segundos sin manual previo.

| Grupo de Patrones Evaluados | C1 | C2 | C3 | C4 | C5 | Veredicto | Justificación y Condiciones de Diseño |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **G1. Ergonomía de Ventanas y Navegación Desktop** (Geometría adaptativa `1280×720`/`1440×900`, *Size Box* resize, *WindowShade*, Dock toggle, `Esc` y `Cmd/Ctrl+K`) | 5/5 | 4/5 | 5/5 | 5/5 | 5/5 | **APROBADO** | Elimina la colisión actual con `NOTE.TXT` y convierte el escritorio en un entorno de trabajo auténtico. En móvil `<md` no se fuerza arrastre ni resize; se traduce en navegación directa por tarjetas. |
| **G2. Fichas Datasheet + Diagramas SVG Interactivos en `Systems — Finder`** (Cabecera `REV`/`DOC-ID`, pestañas `Overview / Architecture / Spec`, nodos clicables para `SYS-01` y `SYS-02`, `FIG.02`/`03`) | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | **APROBADO** | Resuelve la brecha crítica de los proyectos `Private Host`: transforma prosa técnica en arquitectura visual verificable (Gateway ARM64 y pipeline LLM → OR-Tools CP-SAT) en menos de 3 segundos. |
| **G3. *Desk Accessories* Ligeros y Visor SDD** (`Control Panel`, `About SergioOS`, `Key Caps`, comparador paso a paso `Vibe Coding ⇄ Spec-Driven`) | 5/5 | 4/5 | 4/5 | 5/5 | 5/5 | **APROBADO** | Profundiza el linaje System 7 sin recargar el dock inferior (accesibles desde el menú superior `SergioOS`/`View` y `Cmd/Ctrl+K`). El selector SDD vincula directamente el TFG con la práctica de ingeniería. |
| **G4. Telemetría Teleco / Monitor `NetOps.mon`** (Mapa arquitectónico en 3 capas estilo `htop` / fósforo cálido o papel con nodos clicables a `Experience` y `Systems`) | 5/5 | 5/5 | 4/5 | 5/5 | 4/5 | **APROBADO** | Condición de claridad `<3s`: debe presentarse explícitamente como **mapa interactivo del stack operativo de Sergio** (`Cisco IOS/POST → Linux ARM64/SDD → OR-Tools CP-SAT`) basado en datos reales, nunca como métricas simuladas sin contexto. |
| **G5. Hoja Editorial Suiza Imprimible (`CV` + *Quick Reader Mode*)** (Vista lineal de lectura en 20s, botón directo y salida PDF limpia vía `@media print` / `window.print()`) | 5/5 | 5/5 | 5/5 | 5/5 | 5/5 | **APROBADO** | Indispensable para *recruiters* con tiempo limitado y compatibilidad SEO/DOM sin abandonar el contrato visual de papel archivístico e impreso suizo. |
| **G6. Anti-Patrones Descartados** (Video loops tipo Poolsuite, pieles múltiples Aqua/XP de ryOS, chording de 3 botones de Plan 9 `acme`, *glow*/curvatura CRT neón, amarillo saturado Playdate) | 1/5 | 1/5 | 2/5 | 3/5 | 2/5 | **DESCARTADO** | Violan el sistema cromático y anti-slop de `DESIGN.md`, degradan el tiempo de carga estático, introducen fricción de aprendizaje (`>3s`) o resultan inaccesibles en trackpad y móvil. |

---

## 4. Especificación Visual, Interactiva y Ergonómica

### 4.1 Estados de Ventana y Micro-interacciones del Escritorio

Cada ventana gestionada por `SergioOS.jsx` debe responder a una máquina de estados determinista y visualmente inequívoca:

| Estado | Borde y Sombra | Barra de Título (`h-8`, `32px`) | Controles Visibles | Comportamiento de Interacción |
| :--- | :--- | :--- | :--- | :--- |
| **Activa (En foco)** | `1px solid #1C1B18`; sombra `5px 5px 0px rgba(28,27,24,0.20)` | Fondo `#F3F0E7` con *pinstripes* horizontales de `1px` y etiqueta centrada `#FAF8F3` en `#1C1B18` | `×` (Close, izq.), título mono, `–` (WindowShade) y `□` (Zoom, der.) + *Size Box* en esquina inferior derecha | Arrastrable desde barra de título (`cursor-grab`), redimensionable desde *Size Box* (`minW: 360`, `minH: 240`), cerrable con `Escape` si no hay menú abierto. |
| **Inactiva (Segundo plano)** | `1px solid #1C1B18/65`; sombra `2px 2px 0px rgba(28,27,24,0.09)` | Fondo plano `#E7E3D9` sin *pinstripes*; texto `#6B675D` | Mismos controles atenuados; clic en cualquier área eleva `topZ + 1` y pasa a Activa | Mantiene legibilidad pasiva sin competir por la atención con la ventana enfocada. |
| **Enrollada (*WindowShade*)** | `1px solid #1C1B18` (si activa) o `#1C1B18/65`; altura total fija `32px` | Conserva *pinstripes* si está en foco; indicador visual en botón `–` / `+` | Cuerpo colapsado (`shaded: true`); oculta *Size Box* hasta desplegar | Doble clic sobre barra de título (o clic en botón `–`) alterna `shaded`; el usuario despeja el espacio inferior sin perder posición `(x, y)` ni tamaño `(w, h)`. |
| **Minimizada al Dock** | Oculta del lienzo (`minimized: true`, `open: true`) | — | Indicador terracotta `#C24E27` (`w-1.5 h-1.5`) activo en su botón del Dock | Clic en el botón del Dock de una ventana **ya enfocada y visible** la minimiza; clic cuando está minimizada o en segundo plano la restaura y enfoca. |
| **Maximizada** | `left: 14`, `top: 12`, `width: calc(100% - 118px)`, `height: calc(100% - 76px)` | Fondo `#F3F0E7` con *pinstripes*; `cursor-default` | Botón `□` muestra estado restaurable (`Restore`); desactiva arrastre y *Size Box* | Deja libre la columna derecha de iconos (`118px`) y la franja inferior del Dock (`76px`). |

**Atajos de teclado y accesibilidad:**
- `Escape`: cierra primero cualquier menú desplegable abierto (`openMenu`), después el lanzador rápido (`Cmd/Ctrl+K`) si está activo, o desenfoca/cierra el accesorio modal activo.
- `Cmd/Ctrl + K`: abre un lanzador rápido minimalista estilo System 7 / HyperCard (`bg-[#FAF8F3] border border-[#1C1B18] shadow-[4px_4px_0px_rgba(28,27,24,0.20)]`) para saltar a cualquier app, proyecto (`SYS-01..04`), *Desk Accessory* o comando (`Print CV`, `Quick Reader`).
- Semántica ARIA: cada ventana incorpora `role="dialog"` (o `role="region"` con `aria-label={app.title}`), y los botones de barra de título e iconos del escritorio permiten navegación completa por teclado (`Tab` / `Enter`).

---

### 4.2 Geometría Desktop (`1280×720` y `1440×900` sin Colisión `NOTE.TXT` / Dock)

#### Diagnóstico cuantitativo del estado actual
En `src/components/os/SergioOS.jsx`:
- La barra superior (`<header>`) mide `h-7` (`28px`), dejando un `<main>` de alto útil `vh - 28`:
  - En **`1280×720`**: alto útil del escritorio = `692px`.
  - En **`1440×900`**: alto útil del escritorio = `872px`.
- La columna derecha de iconos (`right-5 top-5 w-[84px]`, `SergioOS.jsx:607`) ocupa aproximadamente los `118px` derechos.
- El Dock (`bottom-4`, `SergioOS.jsx:731`) ocupa ~`44px` de altura más `16px` de margen inferior = **`60px` reservados abajo** (cota máxima segura inferior para ventanas: `y + h <= vh - 28 - 70 = vh - 98`).
- `NOTE.TXT` (`left-10 bottom-6 w-[245px]`, `SergioOS.jsx:567`) ocupa `x = 40..285` y una altura aproximada de `165px` desde `bottom-6` (`24px`), es decir, **`y ≈ 503..668` en `1280×720`**.
- Sin embargo, `getInitialWindows(1280)` (`SergioOS.jsx:81-94`) fija `readme` en `{ x: 40, y: 24, w: 563, h: 555 }`, alcanzando **`y = 579px`**: invade `76px` de la zona de `NOTE.TXT` en `1280×720` y en `md` (`768px–1024px`) colisiona también con `Terminal`.

#### Especificación de geometría adaptativa sin colisiones
Para garantizar **0 px de solapamiento** entre `ReadMe.md`, `Terminal`, `NOTE.TXT`, la columna derecha de iconos y el Dock tras el montaje en cliente:

1. **Cálculo inicial basado en `vw` y `vh` reales (tras montar en cliente, manteniendo valores deterministas en SSR):**
   - Zona segura útil de `<main>`:
     - `deskH = vh - 28`
     - `safeBottomY = deskH - 74` (margen limpio sobre el Dock: `618px` en `720p`, `798px` en `900p`).
     - `safeRightX = vw - 124` (margen limpio a la izquierda de los iconos: `1156px` en `1280`, `1316px` en `1440`).
2. **Distribución objetivo en `1280×720` (`deskH = 692px`):**
   - **`NOTE.TXT`:** Se mantiene visible en `left-7 bottom-[74px]` (`x: 28..273`, `y: ~455..618`) o desplazada bajo `Terminal` en `x: 610, bottom: 74` (`y: ~455..618`). La opción más limpia para preservar el equilibrio visual izquierdo es **anclar `NOTE.TXT` bajo `Terminal` en la mitad derecha** (`right-[132px] bottom-[74px]` o alineada con `termX`) **o** compactar `ReadMe.md` a `h = 430px` (`y: 18..448`) dejando `NOTE.TXT` intacta abajo a la izquierda (`y: 468..620`, `20px` de aire entre ambas).
   - **Coordenadas recomendadas en `1280×720` (con `NOTE.TXT` visible bajo `ReadMe.md` o bajo `Terminal`):**
     - `readme`: `x: 28, y: 18, w: 560, h: 432` → ocupa `x: 28..588`, `y: 18..450` (espacio interior legible sin tapar `NOTE.TXT` en `y: 468..618` ni el Dock en `y >= 632`).
     - `terminal`: `x: 608, y: 36, w: 528, h: 390` → ocupa `x: 608..1136`, `y: 36..426` (respeta los `124px` de iconos a la derecha y deja margen holgado sobre el Dock).
     - Si se opta por mantener `readme` alta (`h: 530`) en `1280×720`, entonces **`NOTE.TXT` debe posicionarse alineada bajo `Terminal`** (`x = termX`, `y = 446`, `h ≈ 160` hasta `606`), evitando cualquier cruce en ambos casos.
3. **Distribución objetivo en `1440×900` (`deskH = 872px`):**
   - `readme`: `x: 40, y: 24, w: 610, h: 565` → termina en `y = 589px`, dejando `> 40px` libres antes de `NOTE.TXT` (`y ≈ 633..798`) y `> 200px` sobre el Dock (`y ≈ 812`).
   - `terminal`: `x: 678, y: 72, w: 560, h: 440` → termina en `x = 1238px` (a `78px` de la columna de iconos) y `y = 512px`.
4. **Actualización de `tileWindows()` (`SergioOS.jsx:219-248`):**
   - Sustituir `vh - 110` por `vh - 108` garantizando `maxH <= deskH - 76`, de modo que el mosaico nunca invada el Dock ni la columna de iconos derecha.
   - Al ejecutar `resetDesktop()`, recalcular con `(window.innerWidth, window.innerHeight)` reales.

---

### 4.3 Estrategia Móvil (`<md`, referencia `390×844`)

En `<md`, forzar ventanas arrastrables y redimensionables degrada la usabilidad. La adaptación sigue el modelo **HyperCard + Playdate**: pantalla de inicio editorial compacta más vistas de aplicación a pantalla completa con barra de retorno `← Desktop` con *pinstripes* (`SergioOS.jsx:766-801`).

1. **Portada móvil ejecutiva (resuelve legibilidad `<3s` + SEO DOM):**
   - En `SergioOS.jsx:803-823`, evolucionar el bloque inicial sobre la cuadrícula de aplicaciones para renderizar un `<h1>` real en `Instrument Serif` (`Network Operations & deterministic AI systems.`), junto al retrato `public/profile.webp` en formato miniatura archivística (`FIG.01`, `56×72px` con borde `1px solid #1C1B18` y sombra `2px 2px 0px`), estado `#C24E27` y dos acciones directas de 1 toque (`View Systems`, `Quick Reader / CV`) antes del grid de 2 columnas.
   - Mantener `NOTE.TXT` en móvil como nota compacta opcional o colapsable para que las acciones principales quepan por encima del pliegue en `390×844`.
2. **Navegación tipo Stack en `Systems — Finder` (`OSApps.jsx:224-329`):**
   - En `<sm`, reemplazar la lista lateral apilada (que consume demasiada altura vertical) por un selector horizontal compacto en la barra superior (`← Prev · SYS-01..SYS-04 · Next →` o pills `01` `02` `03` `04`) seguido de las pestañas `Overview | Arch | Spec` sobre un inspector continuo sin doble scroll incómodo.
3. **Acceso directo a *Quick Reader* / CV:**
   - Botón dedicado en la cabecera móvil o dentro de la primera fila del grid para leer todo el perfil, experiencia y sistemas en una única columna tipográfica suiza continua y disparar impresión/guardado PDF.

---

### 4.4 Hooks y Comandos de Terminal (`TerminalApp` — `zsh arm64`)

Siguiendo la filosofía de **Plan 9 (`rio` / `acme`)**, `TerminalApp` (`src/components/os/OSApps.jsx:346-512`) actúa como plano de control textual equivalente al escritorio gráfico:

#### Comandos de inspección técnica y documentación (RFC / Man / ASCII)
| Comando | Comportamiento Esperado | Salida / Efecto en el OS |
| :--- | :--- | :--- |
| `open systems/01` .. `04` (o `open sys-01` `[--tab=arch\|spec]`) | Abre `Systems — Finder`, selecciona el proyecto por código/slug y opcionalmente activa la pestaña de arquitectura o especificación. | Enfoca `systems` y sincroniza la ruta `/sergio/systems/...`. |
| `cat systems/01` / `cat systems/02` | Imprime en la Terminal la cabecera RFC (`DOC-ID`, `REV`, `ENV`) y el diagrama topológico en **arte ASCII estricto (`<= 72` cols)** más sus invariantes clave. | Mismo contenido técnico que la vista gráfica, en fósforo `#ECE8DC` / `#D97745`. |
| `cat thesis.md` *(existente, ampliable)* | Muestra resumen SDD; con `--diff` o comando `sdd`, imprime comparativa breve *Vibe Coding vs. Spec-Driven Development*. | Mantiene compatibilidad actual y refuerza narrativa TFG. |
| `open monitor` / `htop` / `top` | Abre el accesorio `NetOps.mon` o imprime una instantánea tabular `htop` de las 3 capas (`Cisco IOS/POST` → `Linux ARM64/SDD` → `OR-Tools CP-SAT`) con barras segmentadas ASCII. | Vincula el imaginario Unix/Teleco con los proyectos reales. |
| `open cv` / `print cv` | Abre la hoja editorial imprimible del CV / *Quick Reader* (y en `print cv`, invoca `window.print()`). | Cero dependencias de servidor; PDF nativo del navegador. |
| `man sergio` | Muestra una página manual estilo BSD/Unix (`NAME`, `SYNOPSIS`, `DESCRIPTION`, `SYSTEMS`, `AUTHOR`). | Lectura estructurada inmediata para perfiles de ingeniería. |

#### Comandos de control del gestor de ventanas y preferencias
| Comando | Comportamiento Esperado |
| :--- | :--- |
| `theme <putty\|drafting\|olive\|graphite>` / `wallpaper [id]` | Cambia directamente a la superficie solicitada (o cicla si no recibe argumento) devolviendo de forma síncrona el nombre de la nueva superficie activa. |
| `ls windows` | Lista las ventanas abiertas con estado (`ACTIVE`, `SHADED`, `MINIMIZED`, `CLOSED`) y dimensiones `(w×h)`. |
| `focus <app>` / `shade <app>` / `close <app>` | Manipula la ventana indicada (`readme`, `systems`, `terminal`, `experience`, `contact`) igual que sus botones de barra de título. |
| `tile` / `reset` | Invoca `tileWindows()` o `resetDesktop()` respetando la geometría segura del viewport. |
| `sfx <on\|off>` | Activa o silencia el sintetizador WebAudio (`playClick`) reproduciendo confirmación sonora solo al activar. |

#### Ergonomía de shell en `TerminalApp`
- **Historial de comandos (`ArrowUp` / `ArrowDown`):** Buffer en memoria de sesión (sin coste en bundle) para navegar comandos previos con `↑` y `↓`.
- **Autocompletado (`Tab`):** Completa prefijos de comandos (`open `, `cat `, `theme `, `shade `) y argumentos válidos (`systems/01`..`04`, `readme`, `experience`, `contact`, `putty`, `drafting`, `olive`, `graphite`).
- **Indicador de cursor e interactividad *Text-as-Interface*:** Cursor de bloque cobre `#D97745` en el prompt `%` y comandos sugeridos en `ReadMe.md` / `NOTE.TXT` clicables para enviarse y ejecutarse directamente en la sesión de Terminal.
