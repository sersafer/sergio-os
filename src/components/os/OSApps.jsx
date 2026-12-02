"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { getPortfolioData } from "@/data/portfolio";

const serifStyle = {
  fontFamily: "var(--font-os-serif), Georgia, serif",
};

const monoStyle = {
  fontFamily: "var(--font-os-mono), ui-monospace, monospace",
};

/* ============================================================================
   1. ReadMe.md — Archival Editorial Monograph Window
   ============================================================================ */
export function ReadMeApp({
  data,
  onOpenApp,
  onCopyEmail,
  copied,
  headingAs = "h1",
}) {
  const locale = data || getPortfolioData("en");
  const { profile, ui } = locale;
  const t = ui.readme;
  const HeadingTag = headingAs === "h2" ? "h2" : "h1";

  return (
    <div className="h-full flex flex-col bg-[#FAF8F3] text-[#1C1B18]">
      <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 sm:py-6">
        {/* Document Meta Line */}
        <div
          style={monoStyle}
          className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-5 border-b border-[#1C1B18]/15 text-[10.5px] uppercase tracking-[0.12em] text-[#757166]"
        >
          <span>{t.docHeader}</span>
          <span className="text-[#C24E27] font-medium">
            ■ {profile.statusBadge}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
          {/* Editorial Text */}
          <div className="sm:col-span-8 space-y-3.5">
            <HeadingTag
              style={serifStyle}
              className="text-3xl sm:text-[36px] leading-[1.05] tracking-[-0.02em] text-[#1C1B18]"
            >
              {t.headlinePre}{" "}
              <em className="italic text-[#C24E27]">{t.headlineItalic}</em>{" "}
              {t.headlinePost}
            </HeadingTag>

            <p className="text-[13.5px] leading-[1.68] text-[#45423B]">
              {t.introLead} <strong>{profile.name}</strong> {t.introMid}{" "}
              <strong>Correos Telecom, S.A.</strong>
            </p>

            <p className="text-[13.5px] leading-[1.68] text-[#45423B]">
              {t.introBody} <strong>{t.introThesis}</strong> {t.introEnd}
            </p>

            {/* Clean Document Action Links */}
            <div className="pt-1.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenApp("systems")}
                className="px-3.5 py-2 bg-[#1C1B18] text-[#FAF8F3] text-xs font-medium hover:bg-[#C24E27] transition-colors cursor-pointer"
              >
                {t.browseSystems}
              </button>
              <button
                type="button"
                onClick={() => onOpenApp("terminal")}
                style={monoStyle}
                className="px-3 py-2 border border-[#1C1B18]/30 bg-[#EFECE3] text-[#1C1B18] text-[11px] hover:border-[#1C1B18] transition-colors cursor-pointer"
              >
                {t.openTerminal}
              </button>
              <button
                type="button"
                onClick={onCopyEmail}
                style={monoStyle}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#1C1B18]/20 text-[11px] text-[#57544B] hover:text-[#1C1B18] hover:border-[#1C1B18] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={12} className="text-[#C24E27]" />
                    <span className="text-[#C24E27]">{t.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span>{t.copyEmail}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Archival Taped Portrait Print */}
          <figure className="sm:col-span-4 max-w-[168px] mx-auto sm:mx-0">
            <div className="p-1.5 bg-white border border-[#1C1B18]/25 shadow-[2px_2px_0px_rgba(28,27,24,0.1)]">
              <Image
                src="/profile.webp"
                alt={profile.shortName}
                width={175}
                height={230}
                preload
                className="w-full aspect-[3/4] object-cover object-top"
              />
            </div>
            <figcaption
              style={monoStyle}
              className="mt-2 text-[9.5px] uppercase tracking-[0.1em] text-[#757166] flex justify-between"
            >
              <span>FIG.01</span>
              <span>MADRID · ES</span>
            </figcaption>
          </figure>
        </div>

        {/* Engineering Philosophy Epigraph */}
        <blockquote className="mt-5 pl-3 border-l-2 border-[#C24E27] text-[12.5px] italic text-[#57544B] leading-relaxed">
          &ldquo;{profile.philosophy}&rdquo;
        </blockquote>

        {/* Footer Facts Grid */}
        <dl className="mt-5 pt-4 border-t border-[#1C1B18]/15 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {t.facts.map(([k, v]) => (
            <div key={k}>
              <dt
                style={monoStyle}
                className="text-[9.5px] uppercase tracking-[0.12em] text-[#757166]"
              >
                {k}
              </dt>
              <dd className="text-xs font-semibold text-[#1C1B18] mt-0.5">
                {v}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Authentic OS Window Status Bar */}
      <div
        style={monoStyle}
        className="h-6 px-3 border-t border-[#1C1B18]/20 bg-[#EFECE3] flex items-center justify-between text-[10px] text-[#6B675D] shrink-0"
      >
        <span>ReadMe.md · UTF-8 · {locale.lang.toUpperCase()}</span>
        <span>{profile.coordinates}</span>
      </div>
    </div>
  );
}

/* ============================================================================
   2. Systems Finder — Classic Column/Master-Detail File Manager
   ============================================================================ */
export function SystemsFinderApp({ data, selectedProjectId, onSelectProject }) {
  const locale = data || getPortfolioData("en");
  const { projects, ui } = locale;
  const t = ui.systems;

  const [filter, setFilter] = useState("all");
  const [internalSelectedId, setInternalSelectedId] = useState(projects[0].id);

  const activeId = selectedProjectId || internalSelectedId;
  const selectProject = (id) => {
    setInternalSelectedId(id);
    if (onSelectProject) onSelectProject(id);
  };

  const visibleProjects =
    filter === "all" ? projects : projects.filter((p) => p.cat === filter);

  const activeProject =
    projects.find((p) => p.id === activeId) || visibleProjects[0] || projects[0];

  const activeVisibleIdx = visibleProjects.findIndex(
    (p) => p.id === activeProject.id
  );

  const stepProject = (delta) => {
    if (!visibleProjects.length) return;
    const baseIdx = activeVisibleIdx >= 0 ? activeVisibleIdx : 0;
    const nextIdx =
      (baseIdx + delta + visibleProjects.length) % visibleProjects.length;
    selectProject(visibleProjects[nextIdx].id);
  };

  return (
    <div className="h-full flex flex-col bg-[#FAF8F3] text-[#1C1B18]">
      {/* Finder Path & Filter Toolbar */}
      <div className="px-3 py-2 border-b border-[#1C1B18]/20 bg-[#EFECE3] flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div
          style={monoStyle}
          className="text-[11px] text-[#45423B] px-2 py-0.5 bg-[#FAF8F3] border border-[#1C1B18]/20 truncate max-w-full"
        >
          /sergio/systems/{filter}/{activeProject.code.toLowerCase()}
        </div>
        <div className="flex items-center gap-1">
          {[
            { id: "all", label: t.all },
            { id: "ai", label: t.ai },
            { id: "web", label: t.web },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                const first =
                  tab.id === "all"
                    ? projects[0]
                    : projects.find((p) => p.cat === tab.id);
                if (first) selectProject(first.id);
              }}
              style={monoStyle}
              className={`px-2 py-0.5 text-[10.5px] border transition-colors cursor-pointer ${
                filter === tab.id
                  ? "bg-[#1C1B18] text-[#FAF8F3] border-[#1C1B18]"
                  : "bg-[#FAF8F3] text-[#57544B] border-[#1C1B18]/20 hover:border-[#1C1B18]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Compact Horizontal Stack Switcher (<sm) */}
      <div className="sm:hidden px-3 py-2 border-b border-[#1C1B18]/15 bg-[#F3F0E7] flex items-center justify-between gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => stepProject(-1)}
          style={monoStyle}
          className="px-2 py-1 text-[10.5px] bg-[#FAF8F3] border border-[#1C1B18]/30 text-[#1C1B18] cursor-pointer"
        >
          ← {t.prev}
        </button>
        <div className="flex items-center gap-1 overflow-x-auto">
          {visibleProjects.map((proj) => {
            const active = proj.id === activeProject.id;
            const shortNum = proj.code.replace("SYS-", "");
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => selectProject(proj.id)}
                style={monoStyle}
                className={`px-2.5 py-1 text-[10.5px] border cursor-pointer ${
                  active
                    ? "bg-[#1C1B18] text-[#FAF8F3] border-[#1C1B18]"
                    : "bg-[#FAF8F3] text-[#1C1B18] border-[#1C1B18]/25"
                }`}
              >
                {shortNum}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => stepProject(1)}
          style={monoStyle}
          className="px-2 py-1 text-[10.5px] bg-[#FAF8F3] border border-[#1C1B18]/30 text-[#1C1B18] cursor-pointer"
        >
          {t.next} →
        </button>
      </div>

      {/* Finder Split View: File List + Archival Inspector */}
      <div className="flex-1 flex flex-col sm:flex-row overflow-hidden">
        {/* Left File Column (sm+) */}
        <div
          role="tablist"
          aria-label="Engineered Systems"
          className="hidden sm:block sm:w-56 border-r border-[#1C1B18]/15 bg-[#F3F0E7] overflow-y-auto shrink-0"
        >
          <div
            style={monoStyle}
            className="px-3 py-1.5 border-b border-[#1C1B18]/10 text-[9.5px] uppercase tracking-[0.12em] text-[#757166] flex justify-between"
          >
            <span>{t.colName}</span>
            <span>{t.colHost}</span>
          </div>
          <div className="divide-y divide-[#1C1B18]/10">
            {visibleProjects.map((file) => {
              const active = file.id === activeProject.id;
              return (
                <button
                  key={file.id}
                  type="button"
                  role="tab"
                  id={`sys-tab-${file.id}`}
                  aria-selected={active}
                  aria-controls={`sys-panel-${file.id}`}
                  onClick={() => selectProject(file.id)}
                  style={monoStyle}
                  className={`w-full px-3 py-2.5 text-left text-[11px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    active
                      ? "bg-[#1C1B18] text-[#FAF8F3]"
                      : "text-[#1C1B18] hover:bg-[#E7E3D7]"
                  }`}
                >
                  <span className="truncate">{file.filename}</span>
                  <span
                    className={`text-[9.5px] shrink-0 ${
                      active ? "text-[#E38D61]" : "text-[#757166]"
                    }`}
                  >
                    {file.size}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right File Inspector — all 4 project panels mounted with hidden for static SEO */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {projects.map((project) => {
            const isSelected = project.id === activeProject.id;
            return (
              <div
                key={project.id}
                role="tabpanel"
                id={`sys-panel-${project.id}`}
                aria-labelledby={`sys-tab-${project.id}`}
                hidden={!isSelected}
                className={isSelected ? "space-y-4" : "hidden"}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div
                      style={monoStyle}
                      className="text-[10px] uppercase tracking-[0.12em] text-[#C24E27] mb-1"
                    >
                      {project.code} · {project.figure} · {project.environment}
                    </div>
                    <h2
                      style={serifStyle}
                      className="text-2xl sm:text-3xl leading-tight text-[#1C1B18]"
                    >
                      {project.name}
                    </h2>
                    <p className="text-xs font-medium text-[#6B675D] mt-0.5">
                      {project.tagline}
                    </p>
                  </div>

                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#C24E27] text-[#FAF8F3] text-xs font-medium hover:bg-[#1C1B18] transition-colors shrink-0"
                    >
                      <span>{t.openLive}</span>
                      <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    <span
                      style={monoStyle}
                      className="text-[10px] uppercase tracking-wider px-2 py-1 border border-[#1C1B18]/20 text-[#6B675D] shrink-0"
                    >
                      {t.privateHost}
                    </span>
                  )}
                </div>

                <p className="text-[13.5px] leading-[1.72] text-[#3B3933]">
                  {project.description}
                </p>

                {project.invariants?.length > 0 && (
                  <div className="pt-3 border-t border-[#1C1B18]/15">
                    <div
                      style={monoStyle}
                      className="text-[9.5px] uppercase tracking-[0.12em] text-[#757166] mb-2"
                    >
                      {t.invariantsTitle}
                    </div>
                    <ul className="space-y-1.5 text-[12.5px] leading-relaxed text-[#3B3933]">
                      {project.invariants.map((inv, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span
                            style={monoStyle}
                            className="text-[10px] text-[#C24E27] pt-0.5 shrink-0"
                          >
                            0{idx + 1}
                          </span>
                          <span>{inv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Clean Stack Table */}
                <div className="pt-3 border-t border-[#1C1B18]/15">
                  <div
                    style={monoStyle}
                    className="text-[9.5px] uppercase tracking-[0.12em] text-[#757166] mb-2"
                  >
                    {t.componentsTitle}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        style={monoStyle}
                        className="text-[10.5px] px-2 py-0.5 bg-[#EFECE3] border border-[#1C1B18]/15 text-[#2C2A26]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Finder Status Bar */}
      <div
        style={monoStyle}
        className="h-6 px-3 border-t border-[#1C1B18]/20 bg-[#EFECE3] flex items-center justify-between text-[10px] text-[#6B675D] shrink-0"
      >
        <span>
          {visibleProjects.length} {t.statusItems} · {t.statusSelected}:{" "}
          {activeProject.code} ({activeProject.filename})
        </span>
        <span className="hidden sm:inline">{t.statusReadOnly}</span>
      </div>
    </div>
  );
}

/* ============================================================================
   3. Terminal — Warm Phosphor Unix Shell that controls the Desktop OS!
   ============================================================================ */
const QUICK_CMDS = [
  { key: "1", cmd: "whoami" },
  { key: "2", cmd: "neofetch" },
  { key: "3", cmd: "cat systems/01" },
  { key: "4", cmd: "cat systems/02" },
  { key: "5", cmd: "ping correos" },
  { key: "6", cmd: "open systems" },
];

const BASE_COMMANDS = [
  "help",
  "whoami",
  "neofetch",
  "man sergio",
  "ls systems",
  "ls windows",
  "cat systems/01",
  "cat systems/02",
  "cat systems/03",
  "cat systems/04",
  "cat thesis.md",
  "spec sdd",
  "ping correos",
  "skills",
  "open readme",
  "open systems",
  "open systems/01",
  "open systems/02",
  "open systems/03",
  "open systems/04",
  "open experience",
  "open contact",
  "open terminal",
  "focus readme",
  "focus systems",
  "focus experience",
  "focus contact",
  "shade readme",
  "shade systems",
  "shade terminal",
  "shade experience",
  "shade contact",
  "close readme",
  "close systems",
  "close experience",
  "close contact",
  "tile",
  "reset",
  "wallpaper",
  "theme putty",
  "theme drafting",
  "theme olive",
  "theme graphite",
  "sfx on",
  "sfx off",
  "lang en",
  "lang es",
  "clear",
];

function resolveProjectQuery(projects, token) {
  if (!token) return null;
  const clean = token.toLowerCase().replace(/^systems\//, "").replace(/^sys-/, "");
  if (clean === "01" || clean === "1" || clean.includes("hermes")) return projects[0];
  if (clean === "02" || clean === "2" || clean.includes("ortools") || clean.includes("shift"))
    return projects[1];
  if (clean === "03" || clean === "3" || clean.includes("grocery") || clean.includes("compristranquis"))
    return projects[2];
  if (clean === "04" || clean === "4" || clean.includes("pomodoro") || clean.includes("citypom"))
    return projects[3];
  return projects.find((p) => p.id === clean || p.code.toLowerCase() === token.toLowerCase()) || null;
}

function resolveAppAlias(token) {
  if (!token) return null;
  const t = token.toLowerCase();
  if (t === "readme" || t === "dossier") return "readme";
  if (t === "systems" || t === "projects" || t === "finder") return "systems";
  if (t === "terminal" || t === "shell" || t === "zsh") return "terminal";
  if (t === "experience" || t === "ledger" || t === "journey") return "experience";
  if (t === "contact" || t === "mail") return "contact";
  return null;
}

export function TerminalApp({
  data,
  onOpenApp,
  onOpenProject,
  onCycleWallpaper,
  onSetWallpaper,
  onSetSfx,
  onSetLang,
  onTileWindows,
  onResetDesktop,
  onShadeWindow,
  onCloseWindow,
  getWindowSummary,
  wallpaperName,
  lang = "en",
}) {
  const enData = getPortfolioData("en");
  const locale = data || enData;
  const { profile, projects, languages, certifications, engineeringStack } = enData;

  const [entries, setEntries] = useState([
    {
      cmd: null,
      lines: [
        "SergioOS 2.6 (arm64-linux-gnu) — tty01",
        "Type 'help', 'neofetch', 'cat systems/01', or press Tab to autocomplete.",
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [draftInput, setDraftInput] = useState("");

  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [entries]);

  const handleCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) =>
      prev[prev.length - 1] === trimmed ? prev : [...prev, trimmed]
    );
    setHistoryIdx(-1);
    setDraftInput("");

    const parts = trimmed.split(/\s+/);
    const cmd = trimmed.toLowerCase();
    const head = parts[0].toLowerCase();
    const arg = parts.slice(1).join(" ").toLowerCase();

    if (cmd === "clear") {
      setEntries([]);
      setInput("");
      return;
    }

    let lines = [];

    if (cmd === "help") {
      lines = [
        "Inspection:",
        "  whoami                 — Profile, availability & Cambridge C1",
        "  neofetch               — SergioOS hardware & stack snapshot",
        "  man sergio             — Manual page (BSD/Unix format)",
        "  ls systems             — List SYS-01..04 engineered systems",
        "  cat systems/01..04     — RFC header + ASCII topology diagram",
        "  cat thesis.md [--diff] — B.S. Thesis on Spec-Driven Development",
        "  spec sdd               — Compare Vibe Coding vs. SDD",
        "  ping correos           — Correos Telecom NetOps health check",
        "  skills                 — Technical domains & verified toolchain",
        "Window & OS Control:",
        "  open <app|systems/0N>  — Focus app or jump directly to SYS-0N",
        "  ls windows             — Inspect window states & geometry",
        "  focus|shade|close <id> — Control any desktop window",
        "  tile | reset           — Tile windows or reset desktop layout",
        "  theme <id> | wallpaper — Switch surface (putty|drafting|olive|graphite)",
        "  sfx <on|off>           — Toggle WebAudio tactile clicks",
        "  lang <en|es>           — Switch interface language (EN / ES)",
        "  clear                  — Clear terminal buffer",
      ];
    } else if (cmd === "whoami") {
      lines = [
        `${profile.name} — ${profile.roleTitle}`,
        `Base      : ${profile.location} (${profile.coordinates})`,
        `Status    : ${profile.statusBadge}`,
        `Role      : Network Operations Engineer (Intern) @ Correos Telecom, S.A.`,
        `Languages : ${languages.map((l) => `${l.name} (${l.level})`).join(" · ")}`,
        `Cert      : ${certifications[0].title} — ${certifications[0].grade} [${certifications[0].reference}]`,
        `Focus     : Cisco IOS · Linux ARM64 · OR-Tools CP-SAT · SDD`,
      ];
    } else if (cmd === "neofetch") {
      const activeLocale = lang.toUpperCase();
      lines = [
        "  +-----------+   sergio@sergio-os",
        "  |  #####    |   --------------------------------------",
        "  |  #        |   OS      : SergioOS 2.6 Archival Edition",
        "  |  #####    |   Host    : Hetzner ARM64 / Static Export",
        "  |      # [] |   Kernel  : Next.js 16.2 · React 19 · TW4",
        "  |  #####    |   Shell   : zsh (arm64-linux-gnu)",
        "  +-----------+   Role    : NetOps Intern @ Correos Telecom",
        `                  Surface : ${wallpaperName || "Warm Putty"} (${activeLocale})`,
        "                  Stack   : Python · TS · Cisco IOS · C/C++ · Go · SQL",
        "                  Accent  : #C24E27 (Terracotta Signal)",
      ];
    } else if (cmd === "man sergio") {
      lines = [
        "SERGIO(1)                 SergioOS General Manual                SERGIO(1)",
        "",
        "NAME",
        `    ${profile.name} — Network Operations & Deterministic AI Systems`,
        "",
        "SYNOPSIS",
        "    sergio [--netops cisco-ios] [--agents arm64] [--solver cp-sat] [--sdd]",
        "",
        "DESCRIPTION",
        "    Final-year Telecommunications Engineering (Telematics) student at URJC",
        "    and Network Operations Engineer (Intern) at Correos Telecom, S.A.",
        "    Connects production router scripting, POST diagnostics, and event",
        "    auditing with self-hosted AI agent gateways and combinatorial solvers.",
        "",
        "SYSTEMS",
        ...projects.map((p) => `    ${p.code}  ${p.filename.padEnd(24, " ")} ${p.name}`),
        "",
        "CONTACT",
        `    Email    : ${profile.email}`,
        `    LinkedIn : ${profile.linkedin}`,
      ];
    } else if (cmd === "ls" || cmd === "ls systems" || cmd === "ls projects") {
      lines = projects.map(
        (p) =>
          `${p.code}  ${p.filename.padEnd(24, " ")} [${p.environment}]`
      );
    } else if (cmd === "ls windows") {
      if (getWindowSummary) {
        const list = getWindowSummary();
        lines = [
          "ID           STATE       GEOMETRY",
          "------------------------------------------",
          ...list.map(
            (w) =>
              `${w.id.padEnd(12, " ")} ${w.state.padEnd(11, " ")} ${w.w}x${w.h} @ (${w.x},${w.y})`
          ),
        ];
      } else {
        lines = ["Window manager summary unavailable."];
      }
    } else if (cmd === "skills") {
      lines = [
        ...locale.skillDomains.map(
          (d) => `${d.code}  ${d.title} — ${d.items.slice(0, 4).join(", ")}`
        ),
        "",
        `Toolchain (${engineeringStack.length}):`,
        `  ${engineeringStack.slice(0, 11).join(" · ")}`,
        `  ${engineeringStack.slice(11).join(" · ")}`,
      ];
    } else if (cmd === "cat thesis.md" || cmd === "cat thesis.md --diff" || cmd === "spec sdd") {
      const showDiff = cmd.includes("--diff") || cmd === "spec sdd";
      lines = [
        "DOC: TFG-URJC-SDD // REV: 2026 // SPEC-DRIVEN DEVELOPMENT",
        "B.S. Thesis — Rey Juan Carlos University (Telematics)",
        "Goal  : Replace ad-hoc prompting with versioned specifications,",
        "        explicit invariants, and deterministic validation gates.",
      ];
      if (showDiff) {
        lines.push(
          "",
          "  DIMENSION        | VIBE CODING          | SPEC-DRIVEN (SDD)",
          "  -----------------+----------------------+--------------------------",
          "  Source of Truth  | Ephemeral chat logs  | Versioned spec & schema",
          "  Math / Rules     | LLM token guessing   | Deterministic solver/gate",
          "  Auditability     | Low / opaque diffs   | Traceable contract checks",
          "  Regression Risk  | High across edits    | Bounded by invariant tests"
        );
      }
    } else if (cmd === "ping correos") {
      lines = [
        "PING correos-telecom.ops (Cisco IOS / POST): 56 data bytes",
        "seq=1  time=1.7ms  [cisco ios router scripting & optimization OK]",
        "seq=2  time=1.9ms  [post platform ticketing & link diagnostics OK]",
        "seq=3  time=1.8ms  [inventory audit + airtable/AI db cleanup OK]",
        "seq=4  time=2.0ms  [event log security review & topology docs OK]",
        "4 packets transmitted, 4 received, 0.0% packet loss",
      ];
    } else if (head === "cat" && arg) {
      const target = resolveProjectQuery(projects, arg);
      if (target) {
        lines = [
          `DOC: ${target.code} // FILE: ${target.filename} // HOST: ${target.host} // REV: ${target.rev}`,
          `TITLE: ${target.name} (${target.figure})`,
          "",
          ...(target.asciiDiagram || []),
          "",
          "INVARIANTS:",
          ...target.invariants.map((inv, idx) => `  [${idx + 1}] ${inv}`),
          `STACK: ${target.tags.join(" · ")}`,
          ...(target.demo ? [`LIVE : ${target.demo}`] : ["HOST : Private / Self-Hosted"]),
        ];
      } else {
        lines = [`cat: ${arg}: No such file. Try 'cat systems/01'..'04' or 'cat thesis.md'.`];
      }
    } else if (head === "open" && arg) {
      const targetProj = resolveProjectQuery(projects, arg);
      if (targetProj && (arg.includes("system") || arg.includes("sys") || /^\d+$/.test(arg))) {
        if (onOpenProject) {
          onOpenProject(targetProj.id);
        } else {
          onOpenApp("systems");
        }
        lines = [`→ Opened Systems Finder at ${targetProj.code} (${targetProj.filename})`];
      } else {
        const appId = resolveAppAlias(arg);
        if (appId) {
          onOpenApp(appId);
          lines = [`→ Focused window: ${appId}`];
        } else {
          lines = [`open: unknown target '${arg}'. Try readme, systems, systems/01..04, experience, contact.`];
        }
      }
    } else if (head === "focus" && arg) {
      const appId = resolveAppAlias(arg);
      if (appId) {
        onOpenApp(appId);
        lines = [`→ Focused ${appId}`];
      } else {
        lines = [`focus: unknown window '${arg}'.`];
      }
    } else if (head === "shade" && arg) {
      const appId = resolveAppAlias(arg);
      if (appId && onShadeWindow) {
        const shaded = onShadeWindow(appId);
        lines = [`→ ${appId}: ${shaded ? "rolled up (WindowShade)" : "expanded"}`];
      } else {
        lines = [`shade: unknown window '${arg}'.`];
      }
    } else if (head === "close" && arg) {
      const appId = resolveAppAlias(arg);
      if (appId && onCloseWindow) {
        onCloseWindow(appId);
        lines = [`→ Closed ${appId}`];
      } else {
        lines = [`close: unknown window '${arg}'.`];
      }
    } else if (cmd === "tile") {
      if (onTileWindows) onTileWindows();
      lines = ["→ Tiled open windows within safe desktop bounds"];
    } else if (cmd === "reset") {
      if (onResetDesktop) onResetDesktop();
      lines = ["→ Reset desktop geometry and NOTE.TXT position"];
    } else if (head === "wallpaper" || head === "theme") {
      if (arg && onSetWallpaper) {
        const name = onSetWallpaper(arg);
        if (name) {
          lines = [`→ Switched desktop surface to ${name}`];
        } else {
          lines = [`theme: unknown surface '${arg}'. Valid: putty, drafting, olive, graphite.`];
        }
      } else {
        const nextSurface = onCycleWallpaper();
        lines = [`→ Switched desktop surface to ${nextSurface}`];
      }
    } else if (head === "sfx") {
      if ((arg === "on" || arg === "off") && onSetSfx) {
        onSetSfx(arg === "on");
        lines = [`→ OS click audio ${arg === "on" ? "enabled" : "muted"}`];
      } else {
        lines = ["Usage: sfx <on|off>"];
      }
    } else if (head === "lang") {
      if ((arg === "en" || arg === "es") && onSetLang) {
        onSetLang(arg);
        lines = [`→ Interface language switched to ${arg.toUpperCase()}`];
      } else {
        lines = ["Usage: lang <en|es>"];
      }
    } else {
      lines = [`sh: ${trimmed}: command not found. Try 'help'.`];
    }

    setEntries((prev) => [...prev, { cmd: trimmed, lines }]);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      if (!history.length) return;
      e.preventDefault();
      if (historyIdx === -1) {
        setDraftInput(input);
        const nextIdx = history.length - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      } else if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
      return;
    }

    if (e.key === "ArrowDown") {
      if (historyIdx === -1) return;
      e.preventDefault();
      if (historyIdx < history.length - 1) {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      } else {
        setHistoryIdx(-1);
        setInput(draftInput);
      }
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      const query = input.toLowerCase();
      if (!query) {
        setInput("help");
        return;
      }
      const matches = BASE_COMMANDS.filter((c) => c.startsWith(query));
      if (matches.length === 1) {
        setInput(matches[0]);
      } else if (matches.length > 1) {
        // Compute longest common prefix
        let prefix = matches[0];
        for (let i = 1; i < matches.length; i += 1) {
          while (!matches[i].startsWith(prefix) && prefix.length > 0) {
            prefix = prefix.slice(0, -1);
          }
        }
        if (prefix.length > query.length) {
          setInput(prefix);
        } else {
          setEntries((prev) => [
            ...prev,
            {
              cmd: null,
              lines: [`matches: ${matches.slice(0, 8).join("  ")}`],
            },
          ]);
        }
      }
    }
  };

  return (
    <div
      style={monoStyle}
      onClick={() => inputRef.current?.focus()}
      className="h-full flex flex-col bg-[#171614] text-[#ECE8DC] text-[11.5px]"
    >
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {entries.map((entry, i) => (
          <div key={i} className="space-y-1">
            {entry.cmd && (
              <div className="flex items-center gap-2">
                <span className="text-[#D97745]">sergio@arm64</span>
                <span className="text-[#78746A]">~ %</span>
                <span className="text-[#FAF8F3]">{entry.cmd}</span>
              </div>
            )}
            {entry.lines.map((line, li) => (
              <div
                key={li}
                className="text-[#C9C4B8] whitespace-pre leading-relaxed overflow-x-auto"
              >
                {line}
              </div>
            ))}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* htop-Style Quick Command Strip */}
      <div className="px-3 py-1.5 border-t border-white/10 bg-[#1E1D1A] flex flex-wrap items-center gap-1.5 shrink-0">
        {QUICK_CMDS.map((q) => (
          <button
            key={q.cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleCommand(q.cmd);
            }}
            className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#292723] hover:bg-[#D97745] hover:text-[#171614] text-[#C9C4B8] text-[10px] whitespace-nowrap transition-colors cursor-pointer shrink-0 group"
          >
            <span className="text-[#D97745] group-hover:text-[#171614]">
              [{q.key}]
            </span>
            <span>{q.cmd}</span>
          </button>
        ))}
      </div>

      {/* Prompt Input with Copper Block Cursor */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCommand(input);
        }}
        className="px-4 py-2 border-t border-white/10 bg-[#141311] flex items-center gap-2 shrink-0"
      >
        <span className="text-[#D97745] shrink-0">sergio@arm64 ~ %</span>
        <div className="flex-1 flex items-center min-w-0">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Terminal command input"
            placeholder="help · neofetch · cat systems/01 (Tab)"
            className="w-full bg-transparent outline-none text-[#FAF8F3] placeholder:text-[#66635B] text-[11.5px] caret-[#D97745]"
          />
          <span
            aria-hidden="true"
            className="os-cursor-blink w-2 h-3.5 bg-[#D97745] shrink-0 ml-1"
          />
        </div>
      </form>
    </div>
  );
}

/* ============================================================================
   4. Experience Ledger — Archival Printable Curriculum Window
   ============================================================================ */
export function ExperienceLedgerApp({ data }) {
  const locale = data || getPortfolioData("en");
  const { journey, skillDomains, languages, certifications, engineeringStack, profile, ui } =
    locale;
  const t = ui.experience;

  return (
    <div className="h-full flex flex-col bg-[#FAF8F3] text-[#1C1B18]">
      <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 space-y-7">
        <div className="flex items-baseline justify-between pb-3 border-b-2 border-[#1C1B18]">
          <h2 style={serifStyle} className="text-3xl text-[#1C1B18]">
            {t.headingPre} <em className="italic">{t.headingItalic}</em>
          </h2>
          <span
            style={monoStyle}
            className="text-[10px] uppercase tracking-[0.12em] text-[#757166]"
          >
            {t.span}
          </span>
        </div>

        <div className="divide-y divide-[#1C1B18]/15">
          {journey.map((entry) => (
            <article key={entry.title} className="py-5 first:pt-0 space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-base font-semibold text-[#1C1B18]">
                    {entry.title}
                  </h3>
                  {entry.active && (
                    <span
                      style={monoStyle}
                      className="text-[9.5px] uppercase tracking-wider px-1.5 py-0.5 bg-[#C24E27] text-[#FAF8F3]"
                    >
                      {t.activeBadge}
                    </span>
                  )}
                </div>
                <span
                  style={monoStyle}
                  className="text-[11px] text-[#757166]"
                >
                  {entry.date}
                </span>
              </div>

              <div
                style={serifStyle}
                className="italic text-lg text-[#C24E27]"
              >
                {entry.subtitle}
              </div>

              <p className="text-[13px] leading-[1.68] text-[#45423B]">
                {entry.desc}
              </p>

              {entry.highlights?.length > 0 && (
                <ul className="pt-1 space-y-1.5 text-[12.5px] leading-[1.58] text-[#3B3933]">
                  {entry.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        style={monoStyle}
                        className="text-[10px] text-[#C24E27] pt-0.5 shrink-0"
                      >
                        —
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div
                style={monoStyle}
                className="pt-1 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-[#757166]"
              >
                {entry.tags.map((tag) => (
                  <span key={tag}>/ {tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Grouped Capabilities Index (with verified SKILL_DOMAINS[].summary) */}
        <div className="pt-4 border-t-2 border-[#1C1B18]">
          <div
            style={monoStyle}
            className="text-[10px] uppercase tracking-[0.14em] text-[#757166] mb-3"
          >
            {t.domainsHeading}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {skillDomains.map((d) => (
              <div key={d.code} className="space-y-2">
                <div>
                  <div
                    style={monoStyle}
                    className="text-[9.5px] text-[#C24E27] uppercase tracking-wider"
                  >
                    {d.code}
                  </div>
                  <div className="text-xs font-semibold text-[#1C1B18]">
                    {d.title}
                  </div>
                </div>
                <p className="text-[11.5px] leading-[1.55] text-[#57544B]">
                  {d.summary}
                </p>
                <ul className="space-y-1 text-[11.5px] text-[#3B3933]">
                  {d.items.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Languages & Cambridge C1 Certification */}
        <div className="pt-4 border-t border-[#1C1B18]/20 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <div
              style={monoStyle}
              className="text-[10px] uppercase tracking-[0.14em] text-[#757166]"
            >
              {t.languagesHeading}
            </div>
            <div className="divide-y divide-[#1C1B18]/15 border-y border-[#1C1B18]/15">
              {languages.map((item) => (
                <div
                  key={item.name}
                  className="py-2 flex items-center justify-between gap-2 text-xs"
                >
                  <span className="font-semibold text-[#1C1B18]">
                    {item.name}
                  </span>
                  <span style={monoStyle} className="text-[11px] text-[#57544B]">
                    {item.level}
                  </span>
                </div>
              ))}
            </div>
            {certifications.map((cert) => (
              <div
                key={cert.reference}
                className="p-2.5 bg-[#EFECE3] border border-[#1C1B18]/20 space-y-0.5"
              >
                <div className="text-xs font-semibold text-[#1C1B18]">
                  {cert.title}
                </div>
                <div
                  style={monoStyle}
                  className="text-[10.5px] text-[#C24E27] font-medium"
                >
                  {cert.grade} · {cert.issued} · {t.certRef} {cert.reference}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <div
              style={monoStyle}
              className="text-[10px] uppercase tracking-[0.14em] text-[#757166]"
            >
              {t.stackHeading}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {engineeringStack.map((item) => (
                <span
                  key={item}
                  style={monoStyle}
                  className="text-[10.5px] px-2 py-0.5 bg-[#EFECE3] border border-[#1C1B18]/15 text-[#2C2A26]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        style={monoStyle}
        className="h-6 px-3 border-t border-[#1C1B18]/20 bg-[#EFECE3] flex items-center justify-between text-[10px] text-[#6B675D] shrink-0"
      >
        <span>{t.statusRecords}</span>
        <span>{profile.location}</span>
      </div>
    </div>
  );
}

/* ============================================================================
   5. Mail Composer — Classic Editorial Dispatch Window
   ============================================================================ */
export function ContactMailApp({ data, onCopyEmail, copied }) {
  const locale = data || getPortfolioData("en");
  const { profile, ui } = locale;
  const t = ui.contact;
  const mailSubject = profile.mailSubject;

  return (
    <div className="h-full flex flex-col bg-[#FAF8F3] text-[#1C1B18]">
      {/* Authentic Mail Header Fields */}
      <div
        style={monoStyle}
        className="divide-y divide-[#1C1B18]/15 border-b border-[#1C1B18]/20 bg-[#F3F0E7] text-[11px]"
      >
        <div className="px-4 py-2 flex items-center gap-3">
          <span className="text-[#757166] w-16 shrink-0">{t.toLabel}</span>
          <span className="text-[#1C1B18] font-medium truncate">
            {profile.email}
          </span>
        </div>
        <div className="px-4 py-2 flex items-center gap-3">
          <span className="text-[#757166] w-16 shrink-0">{t.subjectLabel}</span>
          <span className="text-[#1C1B18] truncate">{mailSubject}</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 sm:p-6 flex flex-col justify-between gap-5">
        <div className="space-y-2.5">
          <h2 style={serifStyle} className="text-3xl leading-tight text-[#1C1B18]">
            {t.headingPre}{" "}
            <em className="italic text-[#C24E27]">{t.headingItalic}</em>.
          </h2>
          <p className="text-[13.5px] leading-[1.7] text-[#45423B]">
            {profile.contactDescription}
          </p>
        </div>

        <div className="space-y-2">
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent(mailSubject)}`}
            className="w-full inline-flex items-center justify-between px-4 py-2.5 bg-[#1C1B18] text-[#FAF8F3] text-xs font-medium hover:bg-[#C24E27] transition-colors"
          >
            <span>{t.openClient}</span>
            <ArrowUpRight size={14} />
          </a>

          <div
            className={`grid gap-2 ${profile.github ? "grid-cols-3" : "grid-cols-2"}`}
          >
            <button
              type="button"
              onClick={onCopyEmail}
              style={monoStyle}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#1C1B18]/25 bg-[#EFECE3] text-[11px] hover:border-[#1C1B18] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={12} className="text-[#C24E27]" />
                  <span className="text-[#C24E27]">{t.copied}</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>{t.copyAddress}</span>
                </>
              )}
            </button>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#1C1B18]/25 bg-[#FAF8F3] text-xs font-medium hover:border-[#1C1B18] transition-colors"
            >
              <span>{t.linkedin}</span>
              <ArrowUpRight size={13} />
            </a>

            {profile.github ? (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#1C1B18]/25 bg-[#FAF8F3] text-xs font-medium hover:border-[#1C1B18] transition-colors"
              >
                <span>{t.github}</span>
                <ArrowUpRight size={13} />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
