# Investigación de Minijuego Retro para SergioOS

> **Propósito del documento:** Explorar y evaluar opciones de minijuego estilo retro compatibles con **SergioOS**, rastreando primero los referentes fundacionales del proyecto (`ryo.lu`, Macintosh System 7, Poolsuite FM, Playdate / Teenage Engineering) y ampliando después a clásicos Unix/Telecom y arcade 1-bit. Todas las propuestas se filtran contra `DESIGN.md`, `PROJECT_SOUL.md` (§1, §4.1 y §6) y la restricción de exportación estática (`output: 'export'`).

---

## 1. Hallazgos en las Inspiraciones Iniciales del Proyecto

Antes de inventar mecánicas desde cero, se revisaron los referentes exactos que definieron el ADN de **SergioOS** (`docs/research/referentes-os-y-editoriales.md`):

| Referente Inicial | ¿Incluye minijuego retro? | Qué incluye / Patrón rescatable | URL de referencia |
| :--- | :--- | :--- | :--- |
| **`ryo.lu` / `os.ryo.lu` (`ryOS`)** | **Sí (nativo)** | Incluye **Minesweeper** completo en React (contador de minas, temporizador, *chord reveal*, botón de reinicio rápido y controles desktop/móvil) junto a utilidades lúdicas como *MacPaint* y *Synth*. | `https://os.ryo.lu/` · `https://github.com/ryokun6/ryos` |
| **Macintosh System 7 (Desk Accessories, 1984–1995)** | **Sí (histórico)** | El único juego oficial incluido por Apple en el menú Apple desde 1984 hasta System 7 fue el **Desk Accessory `Puzzle`** (15-Puzzle deslizante de 4×4 en 1-bit escrito por Andy Hertzfeld en <1 KB, con sonido *"Ta-da!"* al resolverlo y soporte para pegar una imagen propia). En shareware/DAs de la época destacaron **`Tetris DA`**, **`Brickles`** (Breakout 1-bit) y **`Gnop!`** (Pong 1-bit). | `https://www.folklore.org/` · `https://infinitemac.org/` |
| **Poolsuite FM (`poolsuite.net`)** | **No (juego tradicional)** | No incorpora un minijuego arcade clásico; su componente lúdico se basa en la **tactilidad física**, los *Easter eggs* escondidos en menús/archivos y el audio retro inmediato. Aporta el criterio de feedback sonoro WebAudio discreto y reversible. | `https://poolsuite.net/` |
| **Playdate & Teenage Engineering** | **Sí (filosofía 1-bit)** | Juegos ultra-compactos de **1-bit puro** (alto contraste sin degradados, uso de tramas *dither/stipple*, sesiones cortas de 30–90 s, reinicio instantáneo y cero fricción). | `https://play.date/` · `https://teenage.engineering/guides/op-1` |

### Otras fuentes externas de alto encaje (Unix / Telecom / Clásicos retro)
- **`Net` / `NetWalk` (Simon Tatham's Portable Puzzle Collection / Unix X11):** Clásico puzle de lógica en el que un administrador de red debe rotar segmentos ortogonales en una rejilla para reconectar todos los terminales a un servidor central formando un único árbol sin cables sueltos ni bucles (*Spanning Tree*). Encaja de forma extraordinaria con el perfil de Ingeniería Telemática / NetOps (Correos Telecom, Cisco IOS) y con el lenguaje visual de `ArchitectureDiagram.jsx`. (`https://www.chiark.greenend.org.uk/~sgtatham/puzzles/js/net.html`)
- **Clásicos de terminal / CRT monocromo (`Snake` / `Nibbles`):** Acción arcade instantánea que hereda de forma natural la estética de fósforo cálido de `Terminal — zsh` (`#171614`, `#ECE8DC`, `#D97745`) y se siente nativa al invocarse desde consola.

---

## 2. Evaluación con la Rúbrica de 5 Criterios (`PROJECT_SOUL.md` §4.1)

Criterios evaluados de `1` a `5` (máximo `25/25`):
- **C1:** Coherencia visual 100 % `DESIGN.md` (sin neón, sin glassmorfismo, paleta estricta).
- **C2:** Relevancia narrativa con el perfil de Sergio (Teleco/NetOps, Linux ARM64, IA determinista, linaje System 7).
- **C3:** Valor para el visitante (deleite memorable, originalidad, sin estorbar la evaluación profesional).
- **C4:** Viabilidad en `output: 'export'` y jugabilidad real en móvil (`<md`, `390×844`).
- **C5:** Claridad inmediata (`< 3s` sin leer manual).

| Opción | Origen | Mecánica Principal | C1 | C2 | C3 | C4 | C5 | Total | Veredicto |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **A. `NetWalk.da` (Spanning Tree / Enrutado de Red)** | Fuente externa (*Simon Tatham's Net* / Unix X11) | Rotar celdas (`5×5` o `7×7`) para conectar todos los nodos al router central sin bucles ni extremos abiertos. | 5 | 5 | 5 | 5 | 4 | **24/25** | **Recomendación #1 (Mejor encaje de identidad)** |
| **B. `Mines.da` (Buscaminas Archivístico)** | Inspiración directa (`ryo.lu` / `ryOS`) | Despejar cuadrícula clásica (`9×9`, 10 minas) con banderas terracotta `#C24E27`, *chord reveal* y mejor tiempo. | 5 | 4 | 4 | 5 | 5 | **23/25** | **Recomendación #2 (Más fiel a `ryo.lu` y universal)** |
| **C. `Puzzle.da` (Macintosh 15-Puzzle)** | Inspiración directa (Apple System 1–7 DA) | Deslizar 15 fichas en matriz `4×4` (modo números `01–15` o retrato/emblema archivístico) + chime WebAudio. | 5 | 4 | 3 | 5 | 5 | **22/25** | **Mejor homenaje histórico System 7 (minimalista)** |
| **D. `Snake.crt` (Serpiente en Fósforo Cálido)** | Fuente externa (Terminal Unix / retro arcade) | Arcade clásico en pantalla `#171614` + `#ECE8DC` + cobre `#D97745`, lanzable desde `TerminalApp`. | 5 | 3 | 4 | 4 | 5 | **21/25** | **Mejor opción de acción arcade CRT** |
| **E. `Brickles.da` (Breakout 1-bit)** | Inspiración directa (Classic Mac + Playdate) | Pala y bola en 1-bit con tramas *dither* destruyendo bloques; control por ratón o arrastre táctil directo. | 5 | 3 | 4 | 4 | 5 | **21/25** | **Alternativa arcade táctil sin teclado** |

---

## 3. Ficha Detallada de las Opciones Principales

### Opción A — `NetWalk.da` (*Network Routing / Spanning Tree Puzzle*) — **24/25**
- **Por qué destaca:** Ningún portfolio genérico tiene esto, y cuenta exactamente quién es Sergio sin una sola palabra de marketing. Conectar terminales a un núcleo sin crear bucles es literalmente **Spanning Tree Protocol (STP)** aplicado a un puzle retro de 30 segundos.
- **Diseño visual (`DESIGN.md`):**
  - Tablero sobre papel `#FAF8F3` con rejilla fina `1px solid #1C1B18/15`.
  - Trazas desconectadas en tinta atenuada `#1C1B18/35`; en cuanto una rama enlaza con el router central (`CORE`), el grafo se recorre por BFS y toda la ruta activa se ilumina en **Terracotta `#C24E27`** (exactamente igual que el flujo activo de `ArchitectureDiagram.jsx`).
  - Los bucles prohibidos (ciclos) pueden marcarse con un aviso discreto `[LOOP DETECTED]` en la barra superior.
  - Selector de tamaño compacto: `[5×5 Quick]` · `[7×7 NetOps]`, contador `MOVES`, `LINKED: 14/24` y botón `New Topology`.
- **Generación estática determinista:** Un algoritmo de árbol generador aleatorio (*randomized DFS/Prim*) genera tableros **100 % resolubles** en cliente en < 80 líneas de JS puro, luego aplica rotaciones aleatorias a cada celda.
- **Desktop y Móvil (`<md`):** Clic izquierdo / toque rota 90° horario; clic derecho (o pulsación larga / botón candado) bloquea una celda verificada. Cero necesidad de teclado.
- **Comandos Terminal:** `netwalk` (o `play netwalk` / `stp`).

### Opción B — `Mines.da` (*Archival Minesweeper*) — **23/25**
- **Por qué destaca:** Es la referencia literal de `ryo.lu` (`ryOS`) y probablemente el minijuego de escritorio más icónico de la historia. Cualquier recruiter o ingeniero lo entiende en medio segundo.
- **Diseño visual (`DESIGN.md`):**
  - Celdas sin abrir en `#EFECE3` con borde nítido `1px solid #1C1B18` y micro-relieve plano (sin biseles 3D grises tipo Win95 puro).
  - Celdas descubiertas en `#FAF8F3` con números en `IBM Plex Mono` (`1–2` en tinta `#1C1B18/75`, `3+` en `#1C1B18` bold y advertencias altas/banderas en `#C24E27` — respetando la regla de **cero colores arcoíris**).
  - Cabecera técnica en `#171614` (`text-[#ECE8DC]`) con contadores monoespaciados estilo display (`MINES: 10`, `TIME: 042`, botón `[RESET]` con estado `READY / OK / FAULT`).
  - **Primera jugada siempre segura** (las minas se colocan tras el primer clic).
- **Desktop y Móvil (`<md`):** Clic izquierdo abre, clic derecho coloca bandera; incluye conmutador visible `[Reveal | Flag]` para jugar cómodamente con el pulgar en móvil `390×844`.
- **Comandos Terminal:** `mines` / `minesweeper`.

### Opción C — `Puzzle.da` (*System 7 Sliding 15-Puzzle*) — **22/25**
- **Por qué destaca:** Es el guiño más culto y fiel a Macintosh System 7. Ocupa una ventana diminuta (`280×350`), carga al instante y permite alternar entre fichas numeradas (`01..15`) o una lámina archivística (`SystemEmblem` / `FIG.01`).
- **Diseño visual (`DESIGN.md`):** Matriz `4×4` sobre `#EFECE3` hundido; fichas en `#FAF8F3` con `1px solid #1C1B18` y sombra dura `2px 2px 0px`, ficha deslizable resaltada al pasar el cursor, contador de movimientos + mejor marca en `localStorage` y acorde WebAudio de 2 notas al completar.
- **Comandos Terminal:** `puzzle`.

### Opción D — `Snake.crt` (*Warm Phosphor Snake*) — **21/25**
- **Por qué destaca:** Si buscas el factor nostalgia arcade inmediato con sensación de consola/terminal, encaja como un guante con la paleta `#171614` / `#ECE8DC` / `#D97745` de `TerminalApp`.
- **Diseño visual (`DESIGN.md`):** Pantalla CRT cálida plana (sin *glow* neón ni curvatura falsa), cuadrícula sutil, segmentos de serpiente en `#ECE8DC`, paquetes objetivo (`PKT`) en cobre `#D97745`, velocidad progresiva suave y `HIGH SCORE` en `localStorage`.
- **Desktop y Móvil (`<md`):** Flechas / `WASD` + `Space` pausa en desktop; cruceta compacta de 4 botones táctiles (estilo Braun/System 7) + soporte *swipe* en móvil.
- **Comandos Terminal:** `snake`.

### Opción E — `Brickles.da` (*1-Bit Mac Breakout*) — **21/25**
- **Por qué destaca:** Inspirado directamente en *Brickles* (uno de los primeros éxitos 1-bit de Macintosh) y la filosofía *Playdate*. A diferencia de *Snake*, se controla moviendo el ratón o arrastrando el dedo sobre el lienzo, por lo que funciona muy bien en móvil sin botones extra.
- **Diseño visual (`DESIGN.md`):** Fondo `#FAF8F3`, ladrillos en 3 texturas 1-bit (sólido `#1C1B18`, rayado diagonal, y bloques clave `#C24E27`), pala y bola cuadradas con sonido WebAudio de rebote a frecuencias distintas por fila.
- **Comandos Terminal:** `brickles` / `breakout`.

---

## 4. Qué Queda Descartado (Guardrails Anti-Slop y Anti-Bloat)
- **Emuladores DOS / WASM pesados o librerías de motor de juego (`Phaser`, `Kaboom`, `Three.js`):** Inflan innecesariamente el bundle estático de `out/` para un minijuego que se resuelve en 150–250 líneas limpias de React/Canvas.
- **Estética neón / synthwave / *scanlines* parpadeantes / colores arcoíris:** Rompen el contrato visual de `DESIGN.md`.
- **Bloquear contenido profesional (CV, contacto o proyectos) detrás del juego:** A diferencia de portfolios puramente experimentales, SergioOS también sirve para *recruiters* técnicos; el minijuego debe ser siempre un **extra opcional y descubrible**, nunca una barrera.

---

## 5. Integración Recomendada en la Arquitectura Actual de SergioOS

Para mantener intacto el presupuesto aprobado en `PROJECT_SOUL.md` §6.1 (**6 iconos fijos** en escritorio/Dock/móvil `2×3`):

1. **Modalidad recomendada (Desk Accessory nativo):**
   - Registrarlo en `DESK_ACCESSORIES_META` (`src/components/os/SergioOS.jsx`), igual que `NetOps.mon` y `Thesis.spec`, con `da: true` (ventana compacta sin maximizar, borde `1px`, *pinstripes* en foco, botón `×`).
   - **Puntos de descubrimiento:**
     - Menú superior `Apps` (bajo un separador, ej. `NetWalk.da` / `Mines.da`).
     - Paleta rápida `Cmd/Ctrl + K`.
     - Comando dedicado en `TerminalApp` (y listado en `help`).
     - Opcionalmente, una mención discreta en `NOTE.TXT` o en `About SergioOS` (ej. *"Tip: type `netwalk` in Terminal"*).
2. **Alternativa de alta visibilidad (si quieres que se vea a primera vista):**
   - Añadir un botón discreto tipo *Desk Accessory* en la menubar o en el panel móvil (sin romper la cuadrícula `2×3`), o bien ampliar deliberadamente los iconos del escritorio si prefieres protagonismo visual directo.
3. **Requisitos técnicos comunes a cualquier opción elegida:**
   - **100 % bilingüe `EN | ES`** integrado en `getPortfolioData(lang)`.
   - **WebAudio cero-assets:** Reutilizar el `sharedAudioCtx` de `SergioOS.jsx` con micro-tonos mecánicos respetando el estado global `sfx` (silencio).
   - **Persistencia local:** Guardar `bestScore` / `bestTime` / `wins` en `localStorage` bajo una clave propia (`sergioos.game.v1`).
   - **Icono SVG artesanal en `OSIcons.jsx`** (`44×44`, trazo `#1C1B18`, sombra offset, acento `#C24E27`).
   - **Accesibilidad y rendimiento:** Respetar `prefers-reduced-motion`, pausar loops (`requestAnimationFrame` / `setInterval`) cuando la ventana se cierra, minimiza o pierde visibilidad de pestaña (`document.hidden`).
