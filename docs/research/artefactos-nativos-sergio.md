# Artefactos Nativos de SergioOS — Evaluación y Especificación Técnica

> **Alcance del documento:** Investigación aplicada, evaluación multicriterio y especificación visual, interactiva, de datos y de shell para los artefactos nativos de **SergioOS**.  
> **Perfil ancla:** **Sergio Sánchez Fernández** — Ingeniero de Operaciones de Red (Intern) en **Correos Telecom S.A.** (`Cisco IOS`, plataforma `POST`, auditoría de eventos, automatización con `Airtable + AI`), estudiante de último curso de Ingeniería en Telemática en la **URJC** (TFG sobre *Spec-Driven Development* con agentes de IA), y autor de sistemas propios: **Hermes Distributed Agent** en **Hetzner Linux ARM64** (`SYS-01`), **Autonomous Shift Scheduling Agent** con **Google OR-Tools CP-SAT** (`SYS-02`), **ComprisTranquis** (`SYS-03`) y **CityPom** (`SYS-04`).  
> **Contratos base verificados:** `DESIGN.md`, `PROJECT_SOUL.md` (§1, §3 y §4.1), `next.config.mjs` (`output: 'export'`, `images: { unoptimized: true }`) y el estado post-Paso 0 de `src/data/portfolio.js` (líneas 1–182), `src/components/os/OSApps.jsx` (líneas 1–696), `src/components/os/OSIcons.jsx` (líneas 1–105) y `src/components/os/SergioOS.jsx` (líneas 1–874).

---

## Resumen Ejecutivo y Contexto Técnico Post-Paso 0

**SergioOS** ya cuenta con una base arquitectónica y visual sólida tras el saneamiento de Paso 0:
- Se eliminaron los exports muertos en `src/data/portfolio.js` conservando intactos `SITE_URL`, `PROFILE`, `SKILLS`, `SKILL_DOMAINS` (incluido **`SKILL_DOMAINS[].summary`** en las líneas 34–35, 47–48 y 58–59), `JOURNEY` y `PROJECTS`.
- Se corrigieron los defectos base en `SergioOS.jsx` (cierre de `sfx` en líneas 535–537) y `OSApps.jsx` (barra de estado de Finder en línea 336, log síncrono de `wallpaper` en líneas 440–442 y asunto `?subject=` en `mailto:` en línea 655), y se retiró `framer-motion` para reducir el bundle estático.

Sin embargo, la auditoría de `PROJECT_SOUL.md` (§3.3 y §3.4) identifica **cuatro brechas de producto y credibilidad** que impiden que el portfolio alcance nivel referente para recruiters técnicos y engineering managers:
1. **Ceguera técnica en proyectos privados (`SYS-01` y `SYS-02`):** Los dos sistemas más diferenciadores (`hermes-distributed-agent` y `ortools-shift-planner`, `src/data/portfolio.js:104-143`) tienen `demo: null, github: null` y hoy solo muestran un párrafo plano sin esquemas ni contratos verificables.
2. **Desaprovechamiento del diferencial Teleco + SDD:** El portfolio todavía no explota en interfaz nativa el hilo conductor único de Sergio (*Cisco IOS NetOps → Plano de Control Linux ARM64 + Spec-Driven Development → Agentes Deterministas con CP-SAT*).
3. **Subutilización de `SKILL_DOMAINS[].summary` y superficie del OS:** `ExperienceLedgerApp` (`OSApps.jsx:590-601`) omite `d.summary`, el botón `SergioOS` de la menubar (`SergioOS.jsx:370-377`) reinicia el escritorio sin menú clásico, `ContactMailApp` (`OSApps.jsx:620-696`) carece de selector por rol o borrador copiable, y `TerminalApp` (`OSApps.jsx:346-512`) solo cubre 11 comandos básicos.
4. **Restricción absoluta de despliegue (`output: 'export'`):** Todo artefacto debe ejecutarse 100% en cliente sin backend dinámico, sin llamadas a APIs privadas ni simulación engañosa de infraestructura corporativa.

---

## 1. Marco de Evaluación y Rúbrica de 5 Criterios

De acuerdo con `PROJECT_SOUL.md` (§4.1, líneas 120–126), toda propuesta se evalúa de **1 a 5 puntos** en cinco criterios obligatorios (puntuación máxima **25/25**):

| Código | Criterio | Definición y Pregunta de Control |
| :--- | :--- | :--- |
| **C1** | **Coherencia `DESIGN.md`** | ¿Usa exclusivamente Desktop Putty `#DDDAD0`, Archival Paper `#FAF8F3`, Window Chrome `#EFECE3`, India Ink `#1C1B18`, Terracotta Signal `#C24E27`, Sticky Note `#F5E9AA`, Terminal Charcoal `#171614` (`#ECE8DC`/`#D97745`), tipografías `IBM Plex Sans`/`Mono` + `Instrument Serif`, y cero *AI slop*? |
| **C2** | **Relevancia narrativa** | ¿Refuerza de forma directa la identidad de Sergio (Cisco IOS en Correos Telecom, Linux ARM64 Hetzner + Hermes, Google OR-Tools CP-SAT, Spec-Driven Development URJC, ComprisTranquis, CityPom)? |
| **C3** | **Valor para el visitante** | ¿Aporta prueba técnica verificable, reduce fricción de evaluación o mejora la conversión para recruiters y engineering managers? |
| **C4** | **Viabilidad Static Export & Móvil** | ¿Opera 100% en cliente bajo `output: 'export'`, sin secrets/backend, con bundle ligero y usabilidad real en `<md` (`390×844`)? |
| **C5** | **Claridad inmediata (<3s)** | ¿Un visitante comprende qué es el artefacto, qué demuestra y cómo interactuar en menos de 3 segundos sin leer un manual? |

### Matriz Resumen de Puntuaciones y Veredictos (`P1..P7B`)

| ID | Artefacto / Propuesta | C1 | C2 | C3 | C4 | C5 | Total | Veredicto |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **P1** | `Systems — Finder` (`Overview / Architecture / Spec` + SVG Interactivos `SYS-01..04`) | 5 | 5 | 5 | 5 | 5 | **25/25** | **Prioridad Fase 2 (Máxima)** |
| **P2** | `NetOps.mon` Desk Accessory (Topología clicable en 3 capas) | 5 | 5 | 4 | 5 | 4 | **23/25** | **Prioridad Fase 2** |
| **P3** | `Thesis.spec` (Visor *Vibe Coding vs. SDD* + Simulador de Gate) | 5 | 5 | 5 | 5 | 4 | **24/25** | **Prioridad Fase 2** |
| **P4** | `About SergioOS` + `Control Panel` *(y evaluación EN/ES)* | 5 | 4 | 4 | 5 | 4 | **22/25** | **Prioridad Fase 2** *(i18n completo `15/25`: **Opcional**)* |
| **P5** | `Contact — Mail` (Plantillas + Copy) y Suite CLI de `TerminalApp` | 5 | 5 | 5 | 5 | 4 | **24/25** | **Prioridad Fase 2** |
| **P6A** | `Experience — Ledger`: Activación de `SKILL_DOMAINS[].summary` | 5 | 4 | 4 | 5 | 5 | **23/25** | **Prioridad Fase 2 (Quick Win)** |
| **P6B** | `Quick Launch` (`Cmd/Ctrl + K` tipo Spotlight archivístico) | 5 | 3 | 4 | 5 | 4 | **21/25** | **Opcional** *(recomendado en cruce Fase 1–2)* |
| **P7A** | Asistente Chat LLM en vivo dentro del OS | 2 | 3 | 2 | 1 | 1 | **9/25** | **Descartado (Anti-Slop / Anti-Static)** |
| **P7B** | Mapa topológico 3D WebGL / efectos glow de red | 1 | 3 | 1 | 2 | 1 | **8/25** | **Descartado (Anti-Slop / Bloat)** |

---

## 2. Análisis Detallado, Chequeo Anti-Slop y Especificación Visual/Interactiva

---

### P1. `Systems — Finder`: Pestañas `Overview / Architecture / Spec` y Diagramas SVG Editoriales (`SYS-01..04`)

#### Puntuación (Rúbrica de 5 Criterios)
- **C1 Coherencia `DESIGN.md` (5/5):** Planos vectoriales ortogonales en papel `#FAF8F3` con trazo `#1C1B18` (`1.5px`), bloques en `#EFECE3`, nodo crítico resaltado en `#C24E27` y rotulación en `IBM Plex Mono`.
- **C2 Relevancia narrativa (5/5):** Resuelve el principal punto ciego del portfolio (`SYS-01` y `SYS-02` con `demo: null, github: null` en `src/data/portfolio.js:120-121, 141-142`), haciendo tangible la arquitectura real de Hermes ARM64 y Google OR-Tools CP-SAT.
- **C3 Valor para el visitante (5/5):** Permite inspeccionar en un clic cómo se enruta el plano de control multi-canal (`SYS-01`), cómo se evita la alucinación aritmética mediante CP-SAT (`SYS-02`), cómo clasifica `ComprisTranquis` offline (`SYS-03`) y cómo persiste el bucle de `CityPom` (`SYS-04`).
- **C4 Viabilidad Static Export & Móvil (5/5):** SVG inline declarativos en React (`<svg viewBox="...">`), cero dependencias externas pesadas (sin Mermaid ni D3), escalado fluido en `<md` (`390×844`) y respeto a `prefers-reduced-motion`.
- **C5 Claridad inmediata (<3s) (5/5):** Tres pestañas explícitas bajo el título (`[01 Overview]` | `[02 Architecture]` | `[03 Spec]`) y un aviso breve `CLICK NODE TO INSPECT` que invita a explorar sin fricción.
- **Total:** **25/25 — Veredicto: Prioridad Fase 2 (Máxima)**.

#### Chequeo Anti-Slop
- **Prohibido:** Flechas con *glow* neón, degradados cian/púrpura, animaciones de partículas pulsando sin descanso o tarjetas `rounded-2xl` dentro del inspector.
- **Permitido:** Líneas ortogonales rectas de `1.5px` en `#1C1B18`, puntas de flecha geométricas sólidas, esquinas rectas (`rounded-none`), retícula de papel milimetrado sutil (`rgba(28,27,24,0.05)`) y `#C24E27` reservado al flujo determinista o nodo seleccionado.

#### Especificación Visual e Interactiva
1. **Integración en `SystemsFinderApp` (`src/components/os/OSApps.jsx:164-341`):**
   - Conservar la barra de ruta `/sergio/systems/{filter}`, los filtros (`All (4)`, `Self-Hosted AI`, `Web Apps`) y la barra de estado post-Paso 0 (`{visibleFiles.length} items · Selected: {project.code}`, `OSApps.jsx:336`).
   - En el panel inspector derecho (`OSApps.jsx:264-328`), inmediatamente debajo del encabezado (`code · environment`, `h2` `Instrument Serif`, `tagline` y botón `Open Live` o badge `Private Host`), insertar una barra `role="tablist"` con tres pestañas:
     - **`01 Overview`** | **`02 Architecture`** | **`03 Spec`**
     - Estado activo: `bg-[#1C1B18] text-[#FAF8F3] border-[#1C1B18]`.
     - Estado inactivo: `bg-[#EFECE3] text-[#57544B] border-[#1C1B18]/20 hover:border-[#1C1B18]`.
   - En proyectos con `demo: null, github: null` (`SYS-01`, `SYS-02`), abrir por defecto en `Overview` (o permitir entrada directa a `Architecture` vía deep-link/Terminal) y mostrar un acceso rápido `Inspect Architecture Schematic →` al pie del resumen.

2. **Contenido por Pestaña:**
   - **Pestaña `01 Overview`:** Sustituye el bloque único de texto por una ficha técnica escaneable en 4 campos breves (`Problem`, `Architecture Decision`, `Constraints`, `Outcome`) sobre una rejilla de borde fino (`border-[#1C1B18]/15`), seguida del listado actual `Components & Dependencies` (`project.tags`).
   - **Pestaña `02 Architecture` (Diagrama SVG Editorial Interactivo):**
     - Lienzo enmarcado: `border border-[#1C1B18] bg-[#FAF8F3]`, cabecera monoespaciada (`FIG.0X // ARCHITECTURE SCHEMATIC — CLICK NODE TO INSPECT`) y fondo de retícula suave (`16px`).
     - **Esquemas específicos para los 4 sistemas:**
       - **`SYS-01` (`01_hermes_gateway.sys` — `FIG.01`):** `N1: Microsoft Edge Extension` → `[HTTPS + CORS Policy]` → `N2: Hetzner ARM64 Gateway` *(systemd services, environment isolation, session router, persistent memory, tool-calling SDK — nodo núcleo en `#C24E27`)* ↔ `N3: Local Desktop Client` y `N4: Telegram Mobile Fallback`.
       - **`SYS-02` (`02_ortools_cpsat.py` — `FIG.02`):** Pipeline neuro-simbólico en 4 nodos + lazo de retorno HITL: `N1: Natural Language Request` (Desktop / Telegram) → `N2: LLM JSON Spec Extractor` (validación estricta de esquema) → `N3: Google OR-Tools CP-SAT` *(resaltado en `#C24E27`: zero arithmetic hallucinations, hard labor constraints + 10+ weighted soft rules, `OPTIMAL / FEASIBLE`)* → `N4: Artifacts Export` (`.xlsx` via `openpyxl` + `.png` via `Pillow`) con retorno `HITL Surgical Edit & Conflict Audit` hacia `N2`/`N3`.
       - **`SYS-03` (`03_compristranquis.pwa` — `FIG.03`):** `N1: Grocery Item Input` → `N2: NFD Linguistic Classifier` *(normalización Unicode sin acentos + aprendizaje adaptativo en cliente)* → `N3: 21-Aisle / 750+ SKU Graph` → `N4: Local-First Storage & Offline SW` *(zero latency, offline supermarket resilience, verificado con `Vitest`)*.
       - **`SYS-04` (`04_citypom_builder.app` — `FIG.04`):** `N1: Focus Timer Engine` *(grid configurable + descanso proporcional)* → `N2: Deterministic Session Rules` *(recompensa vs. penalización por abandono)* → `N3: Isometric City Renderer` *(construcción por bloques + persistencia `localStorage`)*.
     - **Estados de nodo SVG:**
       - *Default:* `fill="#EFECE3" stroke="#1C1B18" strokeWidth="1.5"`, código en `IBM Plex Mono` (`N1..N4`).
       - *Hover:* Borde `#C24E27` y sombra offset dura (`2px 2px 0px #1C1B18`).
       - *Selected:* `fill="#1C1B18"` con texto `#FAF8F3` y código (`N2`, `N3`) en `#D97745` / `#C24E27`.
     - **Panel Inspector inferior (debajo del SVG):** Bloque fijo de 3 filas (`Role`, `Protocol / Mechanism`, `Guarantee`) en `#F3F0E7` con borde `1px solid #1C1B18/20` que refleja siempre el nodo seleccionado (preseleccionando el nodo núcleo en cada proyecto).
   - **Pestaña `03 Spec` (Contrato Verificable):**
     - Visor de especificación en bloque `#171614` (`text-[#ECE8DC]`, claves y cabeceras en `#D97745`) con cabecera de archivo (`hermes_gateway_contract.json`, `cpsat_shift_contract.json`, `nfd_classifier_invariants.json`, `citypom_state_contract.json`) y botón `Copy Spec JSON` con confirmación `Copied` en `#C24E27`.

3. **Layout Desktop & Mobile + Iconografía + Terminal:**
   - **Desktop (`1280×720` / `1440×900`):** Ventana `systems` recomendada en `760×510` (ajuste desde `710×480` actual en `SergioOS.jsx:90`). Columna izquierda `sm:w-52`, panel derecho con SVG `viewBox="0 0 540 210"` sin desborde horizontal.
   - **Mobile (`<md`, `390×844`):** Lista superior compacta de los 4 archivos (`max-h-[132px]` o píldoras horizontales en 2×2), barra de pestañas en `grid-cols-3`, SVG responsivo (`viewBox="0 0 340 240"` con layout compacto o apilado vertical legible `>= 10px` efectivos) e inspector de nodo inmediatamente debajo.
   - **Iconos (`OSIcons.jsx`):** Se mantiene `SystemsFolderIcon` (`OSIcons.jsx:39-53`) para la app; las pestañas usan micro-glifs SVG inline `14×14` de `1.5px` en `#1C1B18` (cero iconos en cajas pastel).
   - **Comandos de Terminal:** `cat systems/01`..`04` (imprime resumen técnico + contrato clave) y `open systems <01|02|03|04> [overview|arch|spec]` (abre el proyecto y la pestaña exacta).

---

### P2. `NetOps.mon` — Desk Accessory de Topología en 3 Capas

#### Puntuación (Rúbrica de 5 Criterios)
- **C1 Coherencia `DESIGN.md` (5/5):** Emula los *Desk Accessories* de Macintosh System 7 (*Monitors*, *Alarm Clock*) combinados con `htop` en fósforo cálido (`#171614` + `#ECE8DC` + `#D97745`) y papel técnico `#FAF8F3`.
- **C2 Relevancia narrativa (5/5):** Sintetiza las 3 capas exactas del perfil de Sergio en una única matriz navegable:
  1. `L1 · Infrastructure & NetOps` (`Correos Telecom · Cisco IOS · POST · Event Auditing`) → abre `experience`
  2. `L2 · Control Plane & ARM64 Gateway` (`Hetzner ARM64 · Hermes · CORS API · Spec-Driven Dev`) → abre `systems` (`SYS-01`, tab `Architecture`)
  3. `L3 · Deterministic AI & Local-First Apps` (`OR-Tools CP-SAT · ComprisTranquis · CityPom`) → abre `systems` (`SYS-02`, tab `Architecture`)
- **C3 Valor para el visitante (4/5):** Mapa arquitectónico ejecutivo: en menos de 3 segundos un recruiter comprende el stack completo de extremo a extremo y puede saltar a la evidencia técnica de cada capa.
- **C4 Viabilidad Static Export & Móvil (5/5):** 100% estado local determinista, sin sockets ni `fetch` externos, código ligero y ventana compacta totalmente usable en `<md` (`390×844`).
- **C5 Claridad inmediata (<3s) (4/5):** El encabezado explícito `TOPOLOGY MONITOR // SIMULATED LOCAL TELEMETRY` y las 3 tarjetas apiladas con acción `[Inspect →]` dejan claro de inmediato su función de mapa interactivo.
- **Total:** **23/25 — Veredicto: Prioridad Fase 2**.

#### Chequeo Anti-Slop y Honestidad Técnica
- **Restricción crítica de honestidad:** Al desplegarse como exportación estática sin backend ni acceso a la red privada de Correos Telecom o al servidor Hetzner privado, **`NetOps.mon` NO debe simular pings reales ni métricas inventadas de producción**. Debe mostrar visiblemente la etiqueta **`SIMULATED TOPOLOGY · LOCAL TELEMETRY`** arriba y **`Ref Topology · No Live Prod Socket`** en la barra de estado inferior.
- **Prohibido:** Gráficas de área neón, texto verde matriz `#00FF00`, pulsos CSS continuos o porcentajes ficticios tipo `"99.99% AI uptime"`. Usar barras ASCII segmentadas (`[||||||||--]`) y etiquetas de estado sobrias (`[OPERATIONAL]`, `[GATEWAY READY]`, `[OPTIMAL]`).

#### Especificación Visual e Interactiva
1. **Naturaleza y Ventana (Desk Accessory):**
   - **Desktop (`1280×720` / `1440×900`):** Ventana compacta `370×420` (sin botón de maximizar para respetar la convención DA de System 7, solo botón `×` de cierre). Título: `NetOps.mon — 3-Layer Topology`.
   - **Puntos de entrada:** Menú `Apps` → `NetOps.mon`, icono propio en el escritorio/Dock (dentro del presupuesto de ≤7 iconos en `1280×720`), y comando `netops` en `TerminalApp`.
2. **Anatomía de la Interfaz:**
   - **Banda superior tipo monitor (`bg-[#171614] text-[#ECE8DC] px-3.5 py-2.5 border-b border-[#1C1B18]`):**
     - Línea mono `10px`: `TOPOLOGY MONITOR // SIMULATED LOCAL TELEMETRY`.
     - Resumen: `NODE: sersafer.vercel.app` · `LAYERS: 03` · botón `[Run Probe]` (`bg-[#292723] hover:bg-[#D97745] hover:text-[#171614]`).
     - Al pulsar `[Run Probe]`, ejecuta un barrido determinista `L1 → L2 → L3` (`150ms` por etapa, o inmediato bajo `prefers-reduced-motion`) marcando cada capa `[VERIFIED]` en `#D97745` / `#C24E27`.
   - **Cuerpo (`bg-[#FAF8F3] divide-y divide-[#1C1B18]/20`):**
     - **3 filas/capas clicables** con `border-l-[3px] border-transparent hover:border-[#C24E27]` y botón derecho `Inspect →` (`IBM Plex Mono`, `10.5px`):
       - **Layer 01:** `Infrastructure & Cisco IOS NetOps` · `Correos Telecom · POST · Event Auditing` · `[OPERATIONAL]` · barra `[||||||||||]`.
       - **Layer 02:** `Control Plane & ARM64 Gateway` · `Hetzner ARM64 · Hermes · CORS · SDD` · `[GATEWAY READY]` · barra `[||||||||--]`.
       - **Layer 03:** `Neuro-Symbolic & Local-First` · `OR-Tools CP-SAT · NFD PWA · Next.js` · `[OPTIMAL]` · barra `[||||||||||]`.
   - **Barra de estado inferior (`h-6 bg-[#EFECE3]`):** `Ref Topology · No Live Prod Socket` | `Click layer to jump`.
3. **Icono SVG (`NetOpsMonIcon` en `OSIcons.jsx`, `viewBox="0 0 44 44"`):**
   - Sombra offset `x="6" y="10" width="36" height="28"` (`#1C1B18`, `fillOpacity="0.16"`).
   - Chasis de instrumento portátil `x="4" y="8" width="36" height="28"` (`fill="#E8E4D9" stroke="#1C1B18" strokeWidth="1.5"`).
   - Pantalla CRT empotrada `x="8" y="12" width="20" height="16"` (`fill="#171614" stroke="#1C1B18" strokeWidth="1.2"`) con trazo escalonado ortogonal en `#ECE8DC` y punto de disparo `#D97745`.
   - Columna derecha (`x="31"`) con 3 bloques indicadores apilados (representando L1/L2/L3): dos en `#1C1B18` y uno activo en `#C24E27`, más un dial pequeño inferior.
4. **Hooks de Terminal:**
   - `netops` → Abre la ventana `NetOps.mon`.
   - `netops --cli` → Imprime la tabla ASCII de las 3 capas en la terminal.
   - `ping correos` (`OSApps.jsx:420-427`) → Añade línea de sugerencia: `Tip: run 'netops' to open 3-layer topology monitor.`

---

### P3. `Thesis.spec` — Visor de Spec-Driven Development (TFG URJC)

#### Puntuación (Rúbrica de 5 Criterios)
- **C1 Coherencia `DESIGN.md` (5/5):** Documento monográfico en `#FAF8F3` con titular en `Instrument Serif` + cursiva `#C24E27`, tabla comparativa editorial rígida de 2 columnas y visor de contrato en `#171614`.
- **C2 Relevancia narrativa (5/5):** Materializa el TFG en Ingeniería Telemática (URJC) de Sergio (`src/data/portfolio.js:84-91`) y explica la filosofía común detrás de `SYS-01` y `SYS-02`.
- **C3 Valor para el visitante (5/5):** Convierte una palabra clave del CV (*Spec-Driven Development*) en una demostración interactiva: el visitante contrasta *Vibe Coding* frente a *SDD* y prueba un Gate determinista en cliente.
- **C4 Viabilidad Static Export & Móvil (5/5):** Reglas de validación ejecutadas en JavaScript puro y determinista (cero llamadas LLM). En `<md` la comparativa y el simulador se apilan en columna única sin scroll horizontal.
- **C5 Claridad inmediata (<3s) (4/5):** Con el subtítulo *"From ad-hoc prompting to auditable deterministic contracts"* y dos botones explícitos (`[Test Valid Output]` y `[Inject Hallucination]`), el concepto queda demostrado en 3 segundos.
- **Total:** **24/25 — Veredicto: Prioridad Fase 2**.

#### Chequeo Anti-Slop
- **Prohibido:** Insignias tipo *"100% AI Powered"*, confetti o iconos animados al validar.
- **Permitido:** Salida sobria estilo log de CI/CD (`[PASS] schema.constraints`, `[FAIL] max_consecutive_shifts = 7 > 5`) con marcadores cuadrados `#1C1B18` / `#C24E27`.

#### Especificación Visual e Interactiva
1. **Ubicación y Acceso:**
   - Ventana dedicada `Thesis.spec — SDD Monograph` (`620×495` en Desktop).
   - Accesible desde: botón secundario en `ReadMeApp` (`Read Thesis.spec →`), enlace contextual en la tarjeta URJC dentro de `ExperienceLedgerApp` (`OSApps.jsx:534-578`), menú `Apps` → `Thesis.spec` (y opcionalmente 7º icono en escritorio), y comandos Terminal `spec sdd` / `cat thesis.md`.
2. **Estructura Interna (3 Bloques Escaneables):**
   - **Bloque A — Cabecera Editorial (`URJC // B.S. TELEMATICS THESIS`):**
     - Título `Instrument Serif` (`28px`): *"Spec-Driven Development with <em class='italic text-[#C24E27]'>AI</em> agents."*
     - Tesis central en 2 líneas: la especificación formal actúa como fuente única de verdad; el agente de IA queda acotado por esquemas tipados, invariantes duros y puertas deterministas.
   - **Bloque B — Comparativa *Vibe Coding vs. Spec-Driven Development*:**
     - Matriz limpia de 4 ejes (`Source of Truth`, `Constraints`, `Verification`, `Auditability`) con fila de cabecera `#EFECE3` (`1px solid #1C1B18`) y columna `SDD` marcada sutilmente con indicador `#C24E27`. En `<md`, selector segmentado `[Vibe Coding | Spec-Driven]` o tarjetas apiladas.
   - **Bloque C — Simulador Determinista de Contrato (`SDD Gate Verifier`):**
     - Panel izquierdo (`#171614`, `text-[#ECE8DC]`): contrato mínimo basado en `SYS-02` (`team_size == 10`, `max_consecutive_shifts <= 5`, `solver_status in ["OPTIMAL", "FEASIBLE"]`, `arithmetic_by_llm == false`).
     - Panel derecho (`#F3F0E7`, borde `1px solid #1C1B18/20`):
       - Botón `[Test Valid Output]` → Evalúa 4 puertas (`G1 Schema`, `G2 Hard Invariants`, `G3 CP-SAT Solver`, `G4 Audit Trail`) y muestra `[4/4 PASS · MERGE ALLOWED]`.
       - Botón `[Inject Hallucination]` → Inyecta un payload con `max_consecutive_shifts: 7` y `solver_status: "SKIPPED"` y muestra `[FAIL · BLOCKED AT G2/G3: Invariant Violation]`.
3. **Icono SVG (`ThesisSpecIcon` en `OSIcons.jsx`, `viewBox="0 0 44 44"`):**
   - Sombra offset `path` (`#1C1B18`, `fillOpacity="0.16"`).
   - Hoja técnica rectangular `x="8" y="5" width="28" height="34"` (`fill="#FAF8F3" stroke="#1C1B18" strokeWidth="1.5"`).
   - Sello cuadrado en esquina superior derecha (`x="26" y="9" width="6" height="6" fill="#C24E27"`) + glifo `{ }` o marca de verificación geométrica precisa (`1.5px` `#1C1B18`) en el centro + 3 líneas regladas inferiores de especificación.
4. **Hooks de Terminal:**
   - `spec sdd` → Abre la ventana `Thesis.spec`.
   - `spec sdd --verify` → Imprime el resultado determinista `4/4 PASS` en la terminal.
   - `cat thesis.md` (`OSApps.jsx:413-419`) → Añade `Tip: run 'spec sdd' to launch interactive SDD Contract Viewer.`

---

### P4. `About SergioOS` + `Control Panel` (y Evaluación Explícita EN/ES)

#### Puntuación (Rúbrica de 5 Criterios)
- **C1 Coherencia `DESIGN.md` (5/5):** Emula fielmente *About This Macintosh* (modal centrado sin maximizar, tabla de módulos cargados) y los *Control Panels (CDEVs)* clásicos (controles de radio cuadrados/circulares con borde `#1C1B18`, checkboxes con `×`/`✓`, muestras de superficie).
- **C2 Relevancia narrativa (4/5):** Convierte el propio sitio (`Next.js 16 Static Export`, `WebAudio Synth`, `0 External Tracking`) en colofón de ingeniería y ordena las preferencias del entorno.
- **C3 Valor para el visitante (4/5):** Corrige una fricción actual: hoy el botón `SergioOS` de la menubar (`SergioOS.jsx:370-377`) ejecuta `resetDesktop()` directamente sin desplegable. Pasarlo a menú clásico cumple la expectativa inmediata de cualquier usuario de escritorio.
- **C4 Viabilidad Static Export & Móvil (5/5):** Preferencias persistidas en `localStorage` (`sergio-os:prefs:v1`), cero impacto de red. En `<md` sustituye al botón suelto `Surface` (`SergioOS.jsx:851-867`) por una tarjeta coherente `Control Panel`.
- **C5 Claridad inmediata (<3s) (4/5):** Patrón universal del menú superior izquierdo en sistemas Macintosh clásicos.
- **Total:** **22/25 — Veredicto: Prioridad Fase 2** *(el soporte bilingüe completo EN/ES se evalúa aparte como **Opcional 15/25** — ver abajo)*.

#### Chequeo Anti-Slop
- **Prohibido:** Switches tipo iOS modernos con brillos o sombras difusas, sliders con degradados o selectores de tema en tarjetas `rounded-2xl`.
- **Permitido:** Muestras cuadradas `24×24px` con borde `1px solid #1C1B18` y marca activa `#C24E27`, checkboxes planos `14×14px` y listas desplegables idénticas a `File / View / Apps` (`SergioOS.jsx:397-521`).

#### Especificación Visual e Interactiva
1. **Menú `SergioOS` en Menubar (`SergioOS.jsx:370-377`):**
   - Pasa de botón directo a menú desplegable (`openMenu === "system"`):
     - `About SergioOS...`
     - *(separador)*
     - `Control Panel...`
     - `Quick Reader Mode` *(acceso rápido al modo lectura ejecutiva)*
     - *(separador)*
     - `Reset Desktop Layout`
2. **Ventana Modal `About SergioOS` (`400×330` en Desktop, centrado, sin botón de maximizar):**
   - Cabecera con `SystemEmblem` (`48×48`), título `SergioOS` (`Instrument Serif`, `28px`) y subtítulo `Version 2.6 · Archival Workstation`.
   - Tabla estilo *System 7 Memory Breakdown* (`bg-[#EFECE3] border border-[#1C1B18]/25`):
     - `Architecture`: `Next.js 16.2 · Static Export (out/)`
     - `Typography`: `Instrument Serif · IBM Plex Sans · Mono`
     - `Audio Engine`: `WebAudio API (Zero-Asset Synth)`
     - `Loaded Modules`: `ReadMe, Finder, Terminal, Ledger, Mail, NetOps, SDD`
   - Pie: `Engineered by Sergio Sanchez · Madrid, ES` + acción `Open ReadMe.md`.
3. **Ventana `Control Panel — Preferences` (`440×410` en Desktop, modal/ventana estándar en `<md`):**
   - **Desktop Surface:** 4 muestras clicables (`Warm Putty`, `Drafting Grid`, `Olive Studio`, `Studio Graphite`, sincronizadas con `WALLPAPERS` en `SergioOS.jsx:34-79`).
   - **System Audio:** Checkbox `Enable mechanical WebAudio SFX` (sincronizado con `sfx` en `SergioOS.jsx:532-543`).
   - **Workspace:** Checkbox `Show Sticky Note (NOTE.TXT)` (`showNote`) + botón `Reset Window Positions` + botón `Switch to Quick Reader Mode`.
4. **Evaluación Explícita de Soporte EN/ES:**
   - **Estado actual verificado:** Todo el código y los metadatos (`src/app/layout.js:103` `lang="en"`, `src/data/portfolio.js:1-182`, `OSApps.jsx`, `SergioOS.jsx`) están redactados en inglés técnico consistente, óptimo para ingeniería, telecomunicaciones e IA en Europa/remoto.
   - **Análisis bajo la Rúbrica (solo la extensión i18n completo):** C1:5 · C2:3 · C3:3 · C4:2 *(duplica peso y complejidad de mantenimiento de `portfolio.js` sin CMS)* · C5:2 *(riesgo de mezcla de idiomas en Terminal/logs)* = **15/25 (Opcional — Diferido a Fase 3+)**.
   - **Decisión recomendada para Fase 2:** Mantener **EN** como idioma principal de SergioOS y resolver el mercado hispanohablante con fricción mínima: (a) badge informativo en `Control Panel` y `CV` (`Language: EN [Primary] · Native Spanish`), y (b) opción de plantilla `ES` en `Contact — Mail` si un recruiter español desea escribir en castellano.
5. **Icono SVG (`ControlPanelIcon` en `OSIcons.jsx`, `viewBox="0 0 44 44"`):**
   - Sombra offset `x="8" y="8" width="32" height="32"` (`#1C1B18`, `fillOpacity="0.16"`).
   - Cuerpo cuadrado `x="6" y="6" width="32" height="32"` (`fill="#EFECE3" stroke="#1C1B18" strokeWidth="1.5"`).
   - Dos carriles verticales estilo Braun (`x="15"` y `x="28"`, `stroke="#1C1B18" strokeWidth="1.8"`) con dos perillas horizontales rectangulares: izquierda arriba (`fill="#FAF8F3" stroke="#1C1B18"`) y derecha abajo (`fill="#C24E27" stroke="#1C1B18"`).
6. **Hooks de Terminal:** `about` (abre `About SergioOS`), `theme <putty|drafting|olive|graphite>` (cambia `wallpaperIdx` por ID sin tener que ciclar) y `sfx <on|off>`.

---

### P5. `Contact — Mail` (Plantillas por Rol + Smart Copy) y Suite Avanzada de Terminal

#### Puntuación (Rúbrica de 5 Criterios)
- **C1 Coherencia `DESIGN.md` (5/5):** `Mail` conserva el formato de despacho telegráfico en `#FAF8F3` y `#F3F0E7`; `Terminal` mantiene `#171614` con `#ECE8DC` y cobre `#D97745`.
- **C2 Relevancia narrativa (5/5):** Las plantillas de correo cubren los 3 vectores reales de Sergio (`Junior NetOps / Infra`, `AI Systems / Deterministic Agents`, `Technical Collaboration`). Los nuevos comandos de Terminal hacen navegable toda la carrera y los 4 sistemas de Sergio desde teclado.
- **C3 Valor para el visitante (5/5):** Elimina el punto de abandono clásico de `mailto:` en usuarios de webmail (Gmail/Outlook en navegador) añadiendo **`Copy Full Draft`** (copia destinatario + asunto + cuerpo en un clic) junto a `Open Mail Client`.
- **C4 Viabilidad Static Export & Móvil (5/5):** 100% cliente (`useState`, `navigator.clipboard`, `encodeURIComponent`), sin formularios falsos que simulen envíos SMTP inexistentes.
- **C5 Claridad inmediata (<3s) (4/5):** Tres botones de intención encima de `SUBJECT:` + `Open Mail Client` + `Copy Draft`.
- **Total:** **24/25 — Veredicto: Prioridad Fase 2**.

#### Chequeo Anti-Slop
- **Prohibido:** Formularios de contacto falsos con toast *"Message sent successfully!"* cuando no existe backend (`output: 'export'`). La honestidad técnica exige `mailto:` real + copia inteligente al portapapeles.

#### Especificación de `Contact — Mail` (`OSApps.jsx:620-696`)
1. **Dimensiones:** Ampliar ventana `contact` en `SergioOS.jsx:92` de `460×365` a `500×445` para alojar el selector de plantillas y el cuerpo editable sin comprimir los botones.
2. **Controles y Flujo:**
   - Cabecera `TO:` (`PROFILE.email` + botón compacto `Copy`) y selector `TEMPLATE:` con chips en `IBM Plex Mono`:
     - `[NetOps / Infra]` → *"Junior Network Operations Role — Sergio Sanchez"*
     - `[AI Systems]` → *"AI Systems & Automation Opportunity — Sergio Sanchez"*
     - `[Collaboration]` → *"Engineering Inquiry — Sergio Sanchez"*
     - *(Opcional: `[ES · Español]` con saludo en castellano).*
   - Campos editables `SUBJECT:` (`<input>`) y `MESSAGE:` (`<textarea rows={4}>` en `#FAF8F3`, borde `1px solid #1C1B18/25`, foco `#1C1B18`).
   - **Acciones:**
     - Primario (`bg-[#1C1B18] text-[#FAF8F3] hover:bg-[#C24E27]`): `Open Mail Client (mailto:)` con `?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`.
     - Secundarios (`grid-cols-1 sm:grid-cols-3`): `Copy Full Draft`, `Copy Address`, `LinkedIn`.

#### Especificación Completa de Comandos de `TerminalApp` (`OSApps.jsx:346-512`)

Además de conservar los 11 comandos actuales (ya con el log síncrono de `wallpaper` corregido en `OSApps.jsx:440-442`) e incorporar historial `↑`/`↓` + autocompletado `Tab` (planificados en Fase 1), la suite completa para Fase 2 queda definida así:

| Comando | Alias / Flags | Salida en Terminal (`#171614`) | Efecto en el Shell (`SergioOS.jsx`) |
| :--- | :--- | :--- | :--- |
| `neofetch` | `sysinfo` | Emblema ASCII `S` en `#D97745` + ficha: `OS: SergioOS 2.6`, `Host: Madrid, ES`, `Role: NetOps @ Correos Telecom`, `Degree: B.S. Telematics (URJC)`, `Kernel: arm64-linux-gnu`, `Solver: Google OR-Tools CP-SAT`, `Method: Spec-Driven Dev`. | Ninguno (`stdout`) |
| `cat systems/01`..`04` | `cat systems/hermes`, `ortools`, `compristranquis`, `citypom` | Imprime código (`SYS-01..04`), entorno, resumen de caso de estudio, dependencias y URL o `Private Host`. | Ninguno (`stdout`) |
| `man sergio` | `man` | Página estilo manual Unix (`NAME`, `SYNOPSIS`, `DESCRIPTION`, `EXPERIENCE`, `SYSTEMS`, `SEE ALSO`). | Ninguno (`stdout`) |
| `spec sdd` | `spec`, `spec sdd --verify` | Con `--verify`: ejecuta y muestra la traza determinista `4/4 PASS`. Sin flag: resume el TFG y abre visor. | Abre `Thesis.spec` (si no lleva `--verify`/`--cli`) |
| `netops` | `netops --cli` | Con `--cli`: imprime tabla ASCII de las 3 capas (`L1 Cisco IOS`, `L2 ARM64/SDD`, `L3 OR-Tools`). Sin flag: lanza monitor. | Abre `NetOps.mon` (si no lleva `--cli`) |
| `cv` | `resume`, `cv --print` | Imprime resumen ejecutivo y ruta de impresión. | Abre vista `CV / Printable Dossier` (o dispara impresión con `--print`) |
| `theme <id>` | `theme putty\|drafting\|olive\|graphite` | Imprime `→ Switched desktop surface to <Name>` (o lista los 4 IDs válidos si falta argumento). | Cambia `wallpaperIdx` al instante |
| `sfx <on\|off>` | — | Imprime `→ WebAudio SFX: ENABLED` / `MUTED`. | Actualiza estado `sfx` y reproduce clic si `on` |
| `about` | `ver` | Imprime versión, stack (`Next.js 16.2 static`) y créditos. | Abre modal `About SergioOS` |
| `open systems [01..04]` | `open systems 02 arch`, `open systems 01 spec` | Imprime `→ Launched Systems Finder [SYS-02 · architecture]`. | Abre `systems` preseleccionando proyecto y pestaña |

---

### P6. Refinamientos Evaluados (`P6A`, `P6B` y Descartados `P7A`/`P7B`)

#### P6A. Activación de `SKILL_DOMAINS[].summary` en `Experience — Ledger`
- **Puntuación:** C1:5 · C2:4 · C3:4 · C4:5 · C5:5 = **23/25 — Veredicto: Prioridad Fase 2 (Quick Win)**.
- **Evidencia:** `SKILL_DOMAINS` en `src/data/portfolio.js:30-65` ya define `summary` en sus 3 bloques (`DOM-01` líneas 34–35, `DOM-02` líneas 47–48, `DOM-03` líneas 58–59), preservado intencionadamente en Paso 0, pero `ExperienceLedgerApp` (`OSApps.jsx:589-601`) solo renderiza `d.title` y `d.items`.
- **Especificación:**
  - Añadir el código `d.code` (`DOM-01`..`DOM-03`) en `#C24E27` monoespaciado sobre `d.title`.
  - Renderizar `d.summary` en `text-[11.5px] leading-relaxed text-[#57544B] pb-2 mb-2 border-b border-[#1C1B18]/10` antes de `d.items`.
  - En la cabecera del Ledger (`OSApps.jsx:521-531`), junto a `2019 — 2026`, añadir un enlace discreto `[Open Printable CV →]` y, en la tarjeta de `Rey Juan Carlos University` (`JOURNEY[1]`), un enlace `[Inspect Thesis.spec →]`.

#### P6B. `Quick Launch` (`Cmd/Ctrl + K` tipo Spotlight Archivístico)
- **Puntuación:** C1:5 · C2:3 · C3:4 · C4:5 · C5:4 = **21/25 — Veredicto: Opcional**.
- **Especificación:** Paleta modal centrada (`w-[460px] max-w-[calc(100vw-2rem)]`, borde `1px solid #1C1B18`, sombra `5px 5px 0px rgba(28,27,24,0.20)`, fondo `#FAF8F3`, campo de búsqueda mono `> Jump to app, system, or command...`) con filtrado instantáneo sobre apps, `SYS-01..04`, comandos (`neofetch`, `theme graphite`) y acciones (`Copy Email`, `Printable CV`, `Quick Reader Mode`). Accesible por teclado (`Cmd/Ctrl + K`, cierre `Escape`) y mediante un botón compacto `⌘K` en la menubar derecha (`SergioOS.jsx:527-545`).

#### P7A & P7B. Candidatos Descartados (Filtro Anti-Slop y Anti-Bloat)
- **P7A. Widget de Chat LLM en vivo dentro del OS (C1:2 · C2:3 · C3:2 · C4:1 · C5:1 = `9/25` — Descartado):** Incompatible con `output: 'export'` sin exponer proxy/API de pago; introduce latencia, coste y riesgo de alucinación, contradiciendo directamente el mensaje central de Sergio (*"determinismo y especificaciones auditables sobre prompts libres"*).
- **P7B. Topología de red 3D WebGL / Partículas animadas (C1:1 · C2:3 · C3:1 · C4:2 · C5:1 = `8/25` — Descartado):** Viola `DESIGN.md`, infla el bundle JS, drena batería en móvil y entorpece la lectura ejecutiva en <3 segundos.

---

## 3. Contrato de Datos Aditivo (`src/data/portfolio.js`) y Mapa de Integración (`SergioOS.jsx` & `OSIcons.jsx`)

### 3.1 Contrato de Datos Aditivo para `src/data/portfolio.js`

Regla de compatibilidad estricta: **conservar intactos** los exports y campos actuales de `src/data/portfolio.js` (líneas 1–182):
- `SITE_URL` (línea 1)
- `PROFILE` (líneas 3–14)
- `SKILLS` (líneas 17–28, usado por JSON-LD en `src/app/layout.js:97`)
- `SKILL_DOMAINS` (líneas 30–65, manteniendo **`SKILL_DOMAINS[].summary`**)
- `JOURNEY` (líneas 67–101)
- `PROJECTS` (líneas 103–182) y todos sus campos base (`id`, `code`, `name`, `tagline`, `environment`, `description`, `tags`, `demo`, `github`).

A cada objeto de `PROJECTS[]` se le añaden **tres propiedades aditivas** (`caseStudy`, `architecture`, `specContract`) y se exportan las constantes puras `NETOPS_LAYERS`, `SDD_COMPARISON`, `SDD_SAMPLE_CONTRACT`, `MAIL_TEMPLATES` y `SYSTEM_COLOPHON`:

```javascript
// Propiedades aditivas por cada entrada en PROJECTS[] (SYS-01 .. SYS-04)
// Ejemplo completo para SYS-02 (ortools-shift-planner) + contrato común:
{
  id: "ortools-shift-planner",
  code: "SYS-02",
  // ...campos base preservados sin modificación...
  caseStudy: {
    problem:
      "Manual weekly shift rosters for a 10-person team caused rule conflicts and slow adjustments.",
    decision:
      "Neuro-symbolic split: LLM parses natural language into strict JSON; Google OR-Tools CP-SAT solves scheduling.",
    constraints:
      "Hard labor regulations + 10+ weighted soft rules; zero arithmetic delegated to the LLM.",
    outcome:
      "Deterministic OPTIMAL/FEASIBLE schedules with HITL conflict auditing and .xlsx/.png exports.",
  },
  architecture: {
    figureCode: "FIG.02", // FIG.01..FIG.04
    diagramType: "ortools-pipeline", // "hermes-gateway" | "ortools-pipeline" | "compristranquis-local" | "citypom-loop"
    defaultNodeId: "cpsat",
    nodes: [
      {
        id: "prompt",
        code: "N1",
        label: "NL Request",
        sublabel: "Desktop / Telegram",
        role: "Receives natural language scheduling intent and surgical edit requests.",
        protocol: "Telegram Bot API / Local Client",
        guarantee: "Human-in-the-loop approval before export",
        accent: false,
      },
      {
        id: "llm-spec",
        code: "N2",
        label: "JSON Spec Parser",
        sublabel: "LLM Validation",
        role: "Extracts structured shift parameters and validates against strict JSON schema.",
        protocol: "Typed JSON Contract",
        guarantee: "Rejects malformed inputs before solver execution",
        accent: false,
      },
      {
        id: "cpsat",
        code: "N3",
        label: "OR-Tools CP-SAT",
        sublabel: "Combinatorial Solver",
        role: "Computes valid rosters optimizing 10+ soft rules under hard labor constraints.",
        protocol: "Google OR-Tools CpModel / CpSolver",
        guarantee: "Zero arithmetic hallucinations (OPTIMAL / FEASIBLE)",
        accent: true,
      },
      {
        id: "export",
        code: "N4",
        label: "Roster Export",
        sublabel: ".xlsx + .png",
        role: "Generates formatted spreadsheets and visual schedules with conflict audit logs.",
        protocol: "openpyxl + Pillow",
        guarantee: "Reproducible artifacts from solved model state",
        accent: false,
      },
    ],
  },
  specContract: {
    format: "JSON",
    filename: "cpsat_shift_contract.json",
    snippet: `{
  "spec_version": "1.0",
  "team_size": 10,
  "hard_constraints": ["legal_rest_hours", "max_consecutive_shifts <= 5"],
  "soft_weights": { "fair_weekends": 10, "shift_preference": 6 },
  "solver": { "engine": "ortools.cp_sat", "accept_status": ["OPTIMAL", "FEASIBLE"] }
}`,
  },
}
```

#### Esquema resumido de nodos y contratos para `SYS-01`, `SYS-03` y `SYS-04`
- **`SYS-01` (`hermes-distributed-agent`):** `figureCode: "FIG.01"`, `diagramType: "hermes-gateway"`, `defaultNodeId: "gateway"`, nodos `edge` (`Microsoft Edge Extension`, CORS API), `gateway` (`Hetzner ARM64 Gateway`, systemd + session router + memory + tool SDK, `accent: true`), `desktop` (`Local Desktop Client`), `telegram` (`Telegram Mobile Fallback`), `specContract.filename: "hermes_gateway_contract.json"`.
- **`SYS-03` (`compristranquis`):** `figureCode: "FIG.03"`, `diagramType: "compristranquis-local"`, `defaultNodeId: "classifier"`, nodos `input` (`Grocery Input`), `classifier` (`NFD Linguistic Classifier`, `accent: true`), `catalog` (`21-Aisle / 750+ SKU Graph`), `storage` (`Local-First Offline Store`), `specContract.filename: "nfd_classifier_invariants.json"`.
- **`SYS-04` (`citypom`):** `figureCode: "FIG.04"`, `diagramType: "citypom-loop"`, `defaultNodeId: "rules"`, nodos `timer` (`Focus Timer Engine`), `rules` (`Deterministic Session Rules`, `accent: true`), `renderer` (`Isometric City & localStorage`), `specContract.filename: "citypom_state_contract.json"`.

#### Nuevos Exports Aditivos Puros

```javascript
export const NETOPS_LAYERS = [
  {
    id: "L1",
    code: "LAYER 01",
    title: "Infrastructure & Cisco IOS NetOps",
    status: "OPERATIONAL",
    meter: 10,
    summary: "Correos Telecom · Cisco IOS · POST · Event Auditing",
    targetApp: "experience",
    targetProjectId: null,
    targetTab: null,
  },
  {
    id: "L2",
    code: "LAYER 02",
    title: "Control Plane & ARM64 Gateway",
    status: "GATEWAY READY",
    meter: 8,
    summary: "Hetzner ARM64 · Hermes · CORS API · Spec-Driven Dev",
    targetApp: "systems",
    targetProjectId: "hermes-distributed-agent",
    targetTab: "architecture",
  },
  {
    id: "L3",
    code: "LAYER 03",
    title: "Deterministic AI & Local-First Apps",
    status: "OPTIMAL",
    meter: 10,
    summary: "Google OR-Tools CP-SAT · ComprisTranquis PWA · CityPom",
    targetApp: "systems",
    targetProjectId: "ortools-shift-planner",
    targetTab: "architecture",
  },
];

export const SDD_COMPARISON = [
  { axis: "Source of Truth", vibe: "Ad-hoc chat prompt history", sdd: "Versioned YAML/JSON Specification" },
  { axis: "Constraints", vibe: "Implicit in prose instructions", sdd: "Explicit hard invariants & schemas" },
  { axis: "Verification", vibe: "Manual spot-checking", sdd: "Deterministic CI & contract gates" },
  { axis: "Auditability", vibe: "Low (prompt drift)", sdd: "Traceable requirement-to-test trail" },
];

export const SDD_SAMPLE_CONTRACT = {
  specId: "SDD-SHIFT-02",
  yaml: `spec_id: "SDD-SHIFT-02"\nteam_size: 10\ninvariants:\n  - max_consecutive_shifts <= 5\n  - solver_status in ["OPTIMAL", "FEASIBLE"]\n  - arithmetic_by_llm == false`,
  checks: [
    { gate: "G1", label: "JSON Schema Validation", rule: "team_size === 10" },
    { gate: "G2", label: "Hard Labor Invariant", rule: "max_consecutive_shifts <= 5" },
    { gate: "G3", label: "Deterministic Solver Gate", rule: "solver_status in [OPTIMAL, FEASIBLE]" },
    { gate: "G4", label: "Audit Trail Integrity", rule: "arithmetic_by_llm === false" },
  ],
};

export const MAIL_TEMPLATES = [
  {
    id: "netops",
    label: "NetOps / Infra",
    subject: "Junior Network Operations Role — Sergio Sanchez",
    body: "Hi Sergio,\n\nWe reviewed your Correos Telecom Cisco IOS and Linux ARM64 work and would like to discuss a Junior Network Operations / Infrastructure opportunity.",
  },
  {
    id: "ai",
    label: "AI Systems / Agents",
    subject: "AI Systems & Automation Opportunity — Sergio Sanchez",
    body: "Hi Sergio,\n\nYour deterministic agent architecture (Hermes Gateway + Google OR-Tools CP-SAT) and Spec-Driven Development focus caught our attention.",
  },
  {
    id: "collab",
    label: "General / Collab",
    subject: "Engineering Inquiry — Sergio Sanchez",
    body: "Hi Sergio,\n\nI'd like to connect regarding a technical collaboration or engineering role.",
  },
];

export const SYSTEM_COLOPHON = {
  osName: "SergioOS",
  version: "2.6",
  edition: "Archival Workstation",
  architecture: "Next.js 16.2 · Static Export (out/)",
  typography: "Instrument Serif · IBM Plex Sans · IBM Plex Mono",
  audioEngine: "WebAudio API (Zero-Asset Synth)",
};
```

---

### 3.2 Mapa de Integración en `SergioOS.jsx` (`1280×720`, `1440×900` y Mobile `<md` `390×844`)

1. **Presupuesto de Iconos en Desktop (`SergioOS.jsx:607-636`) y Menubar:**
   - Bajo la menubar (`h-7`, `28px`) y sobre el watermark inferior (`bottom-5`), un viewport `1280×720` deja `~660px` útiles verticales.
   - **Regla de no colisión:** Mantener un máximo de **7 iconos** en la columna derecha (`ReadMe.md`, `Systems`, `Terminal`, `Experience`, `Mail` + `NetOps.mon` + `Thesis.spec`), ajustando el paso en pantallas `<780px` de alto (`gap-3` y `w-10 h-10` → `7 × 66px = 462px`, dejando `~200px` de margen libre sobre el watermark `SERGIO SANCHEZ · MADRID · REV 2026` en `SergioOS.jsx:555-563`).
   - **`About SergioOS` y `Control Panel` NO ocupan sitio en el escritorio ni en el Dock principal:** viven dentro del menú desplegable `SergioOS` (`SergioOS.jsx:370-377`), replicando el Apple Menu de System 7.
   - En `Dock` (`SergioOS.jsx:729-761`), mantener las 5–7 apps principales con `px-2 py-1.5` para que en `1280px` el ancho total del Dock no exceda `~680px` y quede holgado frente a `NOTE.TXT` (`left-10 bottom-6`, `w-[245px]`) y al watermark derecho.

2. **Navegación Cruzada con Contexto (`openApp(appId, options)`):**
   - Extender `focusWindow(id, options)` (`SergioOS.jsx:187-197`) y `setMobileApp` (`SergioOS.jsx:101, 766`) con un estado `appLaunchContext` (`{ systems: { projectId, tab } }`):
     - `NetOps.mon` (`Layer 02`) → `openApp("systems", { projectId: "hermes-distributed-agent", tab: "architecture" })`.
     - `NetOps.mon` (`Layer 03`) → `openApp("systems", { projectId: "ortools-shift-planner", tab: "architecture" })`.
     - `TerminalApp` (`open systems 02 spec`) → `openApp("systems", { projectId: "ortools-shift-planner", tab: "spec" })`.
   - `SystemsFinderApp` sincroniza `selectedId` y `activeTab` cuando cambia su prop `launchContext` (permitiendo también limpiar filtro si el proyecto destino estaba oculto por `ai`/`web`).

3. **Adaptación Mobile `<md` (`390×844`, `SergioOS.jsx:765-871`):**
   - La rejilla `grid-cols-2 gap-3` (`SergioOS.jsx:825-868`) pasa de 5 apps + botón `Surface` (6 tarjetas) a 7 apps (`ReadMe.md`, `Systems`, `Terminal`, `Experience`, `Mail`, `NetOps.mon`, `Thesis.spec`) + tarjeta `Control Panel` (8 tarjetas = **4 filas exactas simétricas** sin huecos huérfanos).
   - `About SergioOS` es accesible pulsando el emblema `SergioOS` en la menubar móvil (`SergioOS.jsx:370-377`).
   - Cada nuevo artefacto se renderiza dentro del marco móvil pinstriped con botón `[← Desktop]` (`SergioOS.jsx:767-801`) sin scroll horizontal.

4. **Especificación de Nuevos Iconos en `src/components/os/OSIcons.jsx`:**
   - Todos comparten el contrato estricto de `OSIcons.jsx:19-105`: `viewBox="0 0 44 44"`, `fill="none"`, `aria-hidden="true"`, sombra offset plana `#1C1B18` (`fillOpacity="0.16"`), contorno `stroke="#1C1B18" strokeWidth="1.5"` y único acento `#C24E27` (o `#D97745` dentro de pantallas `#171614`):
     - `NetOpsMonIcon`: Osciloscopio/monitor de rack (`#E8E4D9`) + pantalla CRT `#171614` + forma de onda ortogonal `#ECE8DC` + columna de 3 LEDs de capa (`#1C1B18` / `#C24E27`).
     - `ThesisSpecIcon`: Pliego vertical (`#FAF8F3`) + sello cuadrado `#C24E27` arriba a la derecha + glifo `{ }` / marca de verificación `1.5px` + 3 líneas regladas de especificación.
     - `ControlPanelIcon`: Módulo cuadrado CDEV (`#EFECE3`) + 2 faders verticales `#1C1B18` estilo Braun con deslizadores `#FAF8F3` y `#C24E27`.

---

## 4. Referencias Inspiracionales y Patrones Destilados (`PROJECT_SOUL.md` §4.1)

| Referente | URL Canónica | Patrón Concreto Destilado para SergioOS | Artefacto Aplicado |
| :--- | :--- | :--- | :--- |
| **Macintosh System 7 (Desk Accessories & CDEVs)** | https://infinitemac.org | Menú de sistema en esquina superior izquierda (`About...`, `Control Panels`), accesorios compactos sin botón maximize y barras de título con *pinstripes* solo en foco. | `P2` (`NetOps.mon`), `P4` (`About` + `Control Panel`) |
| **Dieter Rams / Braun (10 Principios & Manuales)** | https://www.vitsoe.com/gb/about/good-design | Controles mecánicos sin ornamento, deslizadores bicolores en cuadrícula ortogonal y jerarquía silenciosa de etiqueta + función. | `P4` (`ControlPanelIcon`), `P1` (`Overview` ficha) |
| **Teenage Engineering (Datasheets & Field UI)** | https://teenage.engineering | Diagramas esquemáticos con códigos alfanuméricos (`FIG.01`, `SYS-02`), tipografía monoespaciada técnica y un único acento naranja/terracotta funcional. | `P1` (Diagramas SVG), `P3` (`Thesis.spec`) |
| **`htop` (Monitor de Sistema TUI)** | https://htop.dev | Barras segmentadas ASCII de densidad fija, cabeceras de estado compactas y cero gráficos ornamentales innecesarios. | `P2` (`NetOps.mon` CRT header & barras de capa) |
| **Plan 9 (`acme` / `rio`)** | https://9p.io/plan9/ | Integración directa entre shell textual y ventanas del escritorio (comandos que abren/inspeccionan artefactos visuales). | `P5` (`TerminalApp` ↔ `SergioOS` / `Systems`) |
| **`ryo.lu` (ryOS)** | https://ryo.lu | Espacialidad táctil con sonido sutil WebAudio, superficies intercambiables y ventanas manipulables con personalidad autoral. | `P4` (`Control Panel`), `P5` (`theme <id>`) |
| **Poolsuite FM** | https://poolsuite.net | Coherencia total de cromatismo nostálgico sin romper la usabilidad moderna ni caer en efectos neón oscuros. | Sistema completo (`P1..P6`) |
