"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import {
  JOURNEY,
  PROFILE,
  PROJECTS,
  SKILL_DOMAINS,
  SKILLS,
} from "@/data/portfolio";

const serifStyle = {
  fontFamily: "var(--font-os-serif), Georgia, serif",
};

const monoStyle = {
  fontFamily: "var(--font-os-mono), ui-monospace, monospace",
};

/* ============================================================================
   1. ReadMe.md — Archival Editorial Monograph Window
   ============================================================================ */
export function ReadMeApp({ onOpenApp, onCopyEmail, copied }) {
  return (
    <div className="h-full flex flex-col bg-[#FAF8F3] text-[#1C1B18]">
      <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 sm:py-7">
        {/* Document Meta Line */}
        <div
          style={monoStyle}
          className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-6 border-b border-[#1C1B18]/15 text-[10.5px] uppercase tracking-[0.12em] text-[#757166]"
        >
          <span>SERGIO_SANCHEZ // DOSSIER.MD</span>
          <span className="text-[#C24E27] font-medium">
            ■ {PROFILE.statusBadge}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
          {/* Editorial Text */}
          <div className="sm:col-span-8 space-y-4">
            <h1
              style={serifStyle}
              className="text-3xl sm:text-[38px] leading-[1.05] tracking-[-0.02em] text-[#1C1B18]"
            >
              Network Operations &amp;{" "}
              <em className="italic text-[#C24E27]">deterministic</em> AI
              systems.
            </h1>

            <p className="text-[13.5px] leading-[1.7] text-[#45423B]">
              I&apos;m <strong>{PROFILE.name}</strong> — Telecommunications
              Engineering student at Rey Juan Carlos University (Madrid) and
              Network Operations Engineer at{" "}
              <strong>Correos Telecom S.A.</strong>
            </p>

            <p className="text-[13.5px] leading-[1.7] text-[#45423B]">
              My work bridges production Cisco IOS operations, Linux ARM64
              self-hosted AI agent gateways, Google OR-Tools combinatorial
              solvers, and my Bachelor&apos;s Thesis on{" "}
              <strong>Spec-Driven Development (SDD)</strong> with AI agents.
            </p>

            {/* Clean Document Action Links */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenApp("systems")}
                className="px-3.5 py-2 bg-[#1C1B18] text-[#FAF8F3] text-xs font-medium hover:bg-[#C24E27] transition-colors cursor-pointer"
              >
                Browse Systems Folder →
              </button>
              <button
                type="button"
                onClick={() => onOpenApp("terminal")}
                style={monoStyle}
                className="px-3 py-2 border border-[#1C1B18]/30 bg-[#EFECE3] text-[#1C1B18] text-[11px] hover:border-[#1C1B18] transition-colors cursor-pointer"
              >
                $ open terminal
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
                    <span className="text-[#C24E27]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Archival Taped Portrait Print */}
          <figure className="sm:col-span-4 max-w-[175px] mx-auto sm:mx-0">
            <div className="p-1.5 bg-white border border-[#1C1B18]/25 shadow-[2px_2px_0px_rgba(28,27,24,0.1)]">
              <Image
                src="/profile.webp"
                alt={PROFILE.shortName}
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

        {/* Footer Facts Grid */}
        <dl className="mt-7 pt-5 border-t border-[#1C1B18]/15 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            ["Role", "NetOps Intern"],
            ["Company", "Correos Telecom"],
            ["Degree", "Telematics (URJC)"],
            ["Focus", "Cisco · ARM64 · SDD"],
          ].map(([k, v]) => (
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
        <span>ReadMe.md · UTF-8</span>
        <span>{PROFILE.coordinates}</span>
      </div>
    </div>
  );
}

/* ============================================================================
   2. Systems Finder — Classic Column/Master-Detail File Manager
   ============================================================================ */
const SYSTEM_FILES = [
  { id: "hermes-distributed-agent", filename: "01_hermes_gateway.sys", cat: "ai", size: "ARM64" },
  { id: "ortools-shift-planner", filename: "02_ortools_cpsat.py", cat: "ai", size: "VPS" },
  { id: "compristranquis", filename: "03_compristranquis.pwa", cat: "web", size: "LIVE" },
  { id: "citypom", filename: "04_citypom_builder.app", cat: "web", size: "LIVE" },
];

export function SystemsFinderApp() {
  const [filter, setFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id);

  const visibleFiles =
    filter === "all"
      ? SYSTEM_FILES
      : SYSTEM_FILES.filter((f) => f.cat === filter);

  const project =
    PROJECTS.find((p) => p.id === selectedId) || PROJECTS[0];

  return (
    <div className="h-full flex flex-col bg-[#FAF8F3] text-[#1C1B18]">
      {/* Finder Path & Filter Toolbar */}
      <div className="px-3 py-2 border-b border-[#1C1B18]/20 bg-[#EFECE3] flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div
          style={monoStyle}
          className="text-[11px] text-[#45423B] px-2 py-0.5 bg-[#FAF8F3] border border-[#1C1B18]/20"
        >
          /sergio/systems/{filter}
        </div>
        <div className="flex items-center gap-1">
          {[
            { id: "all", label: "All (4)" },
            { id: "ai", label: "Self-Hosted AI" },
            { id: "web", label: "Web Apps" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                const first =
                  tab.id === "all"
                    ? SYSTEM_FILES[0]
                    : SYSTEM_FILES.find((f) => f.cat === tab.id);
                if (first) setSelectedId(first.id);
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

      {/* Finder Split View: File List + Archival Inspector */}
      <div className="flex-1 flex flex-col sm:flex-row overflow-hidden">
        {/* Left File Column */}
        <div className="sm:w-56 border-b sm:border-b-0 sm:border-r border-[#1C1B18]/15 bg-[#F3F0E7] overflow-y-auto shrink-0">
          <div
            style={monoStyle}
            className="px-3 py-1.5 border-b border-[#1C1B18]/10 text-[9.5px] uppercase tracking-[0.12em] text-[#757166] flex justify-between"
          >
            <span>Name</span>
            <span>Host</span>
          </div>
          <div className="divide-y divide-[#1C1B18]/10">
            {visibleFiles.map((file) => {
              const active = file.id === selectedId;
              return (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => setSelectedId(file.id)}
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

        {/* Right File Inspector */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div
                style={monoStyle}
                className="text-[10px] uppercase tracking-[0.12em] text-[#C24E27] mb-1"
              >
                {project.code} · {project.environment}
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
                <span>Open Live</span>
                <ArrowUpRight size={13} />
              </a>
            ) : (
              <span
                style={monoStyle}
                className="text-[10px] uppercase tracking-wider px-2 py-1 border border-[#1C1B18]/20 text-[#6B675D] shrink-0"
              >
                Private Host
              </span>
            )}
          </div>

          <p className="text-[13.5px] leading-[1.72] text-[#3B3933]">
            {project.description}
          </p>

          {/* Clean Stack Table */}
          <div className="pt-3 border-t border-[#1C1B18]/15">
            <div
              style={monoStyle}
              className="text-[9.5px] uppercase tracking-[0.12em] text-[#757166] mb-2"
            >
              Components &amp; Dependencies
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((t) => (
                <span
                  key={t}
                  style={monoStyle}
                  className="text-[10.5px] px-2 py-0.5 bg-[#EFECE3] border border-[#1C1B18]/15 text-[#2C2A26]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Finder Status Bar */}
      <div
        style={monoStyle}
        className="h-6 px-3 border-t border-[#1C1B18]/20 bg-[#EFECE3] flex items-center justify-between text-[10px] text-[#6B675D] shrink-0"
      >
        <span>{visibleFiles.length} items · Selected: {project.code}</span>
        <span>Read-Only · Local Spec</span>
      </div>
    </div>
  );
}

/* ============================================================================
   3. Terminal — Warm Phosphor Unix Shell that controls the Desktop OS!
   ============================================================================ */
const QUICK_CMDS = [
  "whoami",
  "ls systems",
  "ping correos",
  "cat thesis.md",
  "open systems",
  "wallpaper",
];

export function TerminalApp({ onOpenApp, onCycleWallpaper }) {
  const [entries, setEntries] = useState([
    {
      cmd: null,
      lines: [
        "SergioOS 2.6 (arm64-linux-gnu) — tty01",
        "Type 'help' for commands, or run 'open systems' / 'wallpaper' to control the desktop.",
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [entries]);

  const handleCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const cmd = trimmed.toLowerCase();

    if (cmd === "clear") {
      setEntries([]);
      setInput("");
      return;
    }

    let lines = [];

    if (cmd === "help") {
      lines = [
        "Commands:",
        "  whoami            — Engineer profile & availability",
        "  ls systems        — List all 4 engineered projects",
        "  ping correos      — Run live Correos Telecom NetOps check",
        "  cat thesis.md     — Read Spec-Driven Development thesis summary",
        "  skills            — List core technical domains",
        "  open readme       — Launch ReadMe.md window",
        "  open systems      — Launch Systems Finder window",
        "  open experience   — Launch Experience Ledger window",
        "  open contact      — Launch Mail window",
        "  wallpaper         — Cycle desktop surface texture",
        "  clear             — Clear terminal buffer",
      ];
    } else if (cmd === "whoami") {
      lines = [
        `${PROFILE.name} (${PROFILE.roleTitle})`,
        `Base     : ${PROFILE.location}`,
        `Status   : ${PROFILE.statusBadge}`,
        `Focus    : Cisco IOS · Linux ARM64 · Self-Hosted Agents · SDD`,
      ];
    } else if (cmd === "ls" || cmd === "ls systems" || cmd === "ls projects") {
      lines = PROJECTS.map(
        (p) => `${p.code}   ${p.name.padEnd(36, " ")} [${p.environment}]`
      );
    } else if (cmd === "skills") {
      lines = SKILLS.map((s, i) => `  ${String(i + 1).padStart(2, "0")}. ${s}`);
    } else if (cmd === "cat thesis.md") {
      lines = [
        "B.S. Thesis — Rey Juan Carlos University (Telematics)",
        "Title : Spec-Driven Development (SDD) with AI Agents",
        "Goal  : Replace unpredictable prompting with auditable specifications",
        "        and deterministic validation pipelines.",
      ];
    } else if (cmd === "ping correos") {
      lines = [
        "PING correos-telecom.ops (Cisco IOS / POST): 56 data bytes",
        "seq=1  time=1.8ms  [router scripting & diagnostics OK]",
        "seq=2  time=2.0ms  [configuration & event auditing OK]",
        "seq=3  time=1.9ms  [airtable + AI workflow sync OK]",
        "3 packets transmitted, 3 received, 0.0% packet loss",
      ];
    } else if (cmd === "open readme") {
      onOpenApp("readme");
      lines = ["→ Launched ReadMe.md"];
    } else if (cmd === "open systems" || cmd === "open projects") {
      onOpenApp("systems");
      lines = ["→ Launched Systems Finder"];
    } else if (cmd === "open experience") {
      onOpenApp("experience");
      lines = ["→ Launched Experience Ledger"];
    } else if (cmd === "open contact" || cmd === "open mail") {
      onOpenApp("contact");
      lines = ["→ Launched Mail Composer"];
    } else if (cmd === "wallpaper") {
      const nextSurface = onCycleWallpaper();
      lines = [`→ Switched desktop surface to ${nextSurface}`];
    } else {
      lines = [`sh: ${trimmed}: command not found. Try 'help'.`];
    }

    setEntries((prev) => [...prev, { cmd: trimmed, lines }]);
    setInput("");
  };

  return (
    <div
      style={monoStyle}
      className="h-full flex flex-col bg-[#171614] text-[#ECE8DC] text-[11.5px]"
    >
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {entries.map((e, i) => (
          <div key={i} className="space-y-1">
            {e.cmd && (
              <div className="flex items-center gap-2">
                <span className="text-[#D97745]">sergio@arm64</span>
                <span className="text-[#78746A]">~ %</span>
                <span className="text-[#FAF8F3]">{e.cmd}</span>
              </div>
            )}
            {e.lines.map((line, li) => (
              <div
                key={li}
                className="text-[#C9C4B8] whitespace-pre-wrap leading-relaxed"
              >
                {line}
              </div>
            ))}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Subtle Quick Command Strip */}
      <div className="px-3 py-2 border-t border-white/10 bg-[#1E1D1A] flex flex-wrap items-center gap-1.5 shrink-0">
        {QUICK_CMDS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => handleCommand(q)}
            className="px-2 py-0.5 bg-[#292723] hover:bg-[#D97745] hover:text-[#171614] text-[#C9C4B8] text-[10px] whitespace-nowrap transition-colors cursor-pointer shrink-0"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Prompt Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCommand(input);
        }}
        className="px-4 py-2.5 border-t border-white/10 bg-[#141311] flex items-center gap-2 shrink-0"
      >
        <span className="text-[#D97745] shrink-0">%</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type 'help' or 'open systems'..."
          className="flex-1 bg-transparent outline-none text-[#FAF8F3] placeholder:text-[#66635B] text-[11.5px]"
        />
      </form>
    </div>
  );
}

/* ============================================================================
   4. Experience Ledger — Archival Printable Curriculum Window
   ============================================================================ */
export function ExperienceLedgerApp() {
  return (
    <div className="h-full flex flex-col bg-[#FAF8F3] text-[#1C1B18]">
      <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-7">
        <div className="flex items-baseline justify-between pb-3 border-b-2 border-[#1C1B18]">
          <h2 style={serifStyle} className="text-3xl text-[#1C1B18]">
            Experience &amp; <em className="italic">Education</em>
          </h2>
          <span
            style={monoStyle}
            className="text-[10px] uppercase tracking-[0.12em] text-[#757166]"
          >
            2019 — 2026
          </span>
        </div>

        <div className="divide-y divide-[#1C1B18]/15">
          {JOURNEY.map((entry) => (
            <article key={entry.title} className="py-5 first:pt-0 space-y-2">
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
                      Active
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

              <p className="text-[13px] leading-[1.7] text-[#45423B]">
                {entry.desc}
              </p>

              <div
                style={monoStyle}
                className="pt-1 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-[#757166]"
              >
                {entry.tags.map((t) => (
                  <span key={t}>/ {t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Grouped Capabilities Index */}
        <div className="pt-4 border-t-2 border-[#1C1B18]">
          <div
            style={monoStyle}
            className="text-[10px] uppercase tracking-[0.14em] text-[#757166] mb-3"
          >
            Technical Domains
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {SKILL_DOMAINS.map((d) => (
              <div key={d.code} className="space-y-1.5">
                <div className="text-xs font-semibold text-[#1C1B18]">
                  {d.title}
                </div>
                <ul className="space-y-1 text-[12px] text-[#57544B]">
                  {d.items.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        style={monoStyle}
        className="h-6 px-3 border-t border-[#1C1B18]/20 bg-[#EFECE3] flex items-center justify-between text-[10px] text-[#6B675D] shrink-0"
      >
        <span>Ledger · 3 Records</span>
        <span>Madrid, Spain</span>
      </div>
    </div>
  );
}

/* ============================================================================
   5. Mail Composer — Classic Editorial Dispatch Window
   ============================================================================ */
export function ContactMailApp({ onCopyEmail, copied }) {
  const mailSubject = `Junior Engineering Opportunity — ${PROFILE.shortName}`;

  return (
    <div className="h-full flex flex-col bg-[#FAF8F3] text-[#1C1B18]">
      {/* Authentic Mail Header Fields */}
      <div
        style={monoStyle}
        className="divide-y divide-[#1C1B18]/15 border-b border-[#1C1B18]/20 bg-[#F3F0E7] text-[11px]"
      >
        <div className="px-4 py-2 flex items-center gap-3">
          <span className="text-[#757166] w-14 shrink-0">TO:</span>
          <span className="text-[#1C1B18] font-medium truncate">
            {PROFILE.email}
          </span>
        </div>
        <div className="px-4 py-2 flex items-center gap-3">
          <span className="text-[#757166] w-14 shrink-0">SUBJECT:</span>
          <span className="text-[#1C1B18]">{mailSubject}</span>
        </div>
      </div>

      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-5">
        <div className="space-y-2.5">
          <h2 style={serifStyle} className="text-3xl leading-tight text-[#1C1B18]">
            Let&apos;s talk about{" "}
            <em className="italic text-[#C24E27]">building together</em>.
          </h2>
          <p className="text-[13.5px] leading-[1.7] text-[#45423B]">
            {PROFILE.contactDescription}
          </p>
        </div>

        <div className="space-y-2">
          <a
            href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(mailSubject)}`}
            className="w-full inline-flex items-center justify-between px-4 py-2.5 bg-[#1C1B18] text-[#FAF8F3] text-xs font-medium hover:bg-[#C24E27] transition-colors"
          >
            <span>Open Default Mail Client</span>
            <ArrowUpRight size={14} />
          </a>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onCopyEmail}
              style={monoStyle}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#1C1B18]/25 bg-[#EFECE3] text-[11px] hover:border-[#1C1B18] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={12} className="text-[#C24E27]" />
                  <span className="text-[#C24E27]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>Copy Address</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#1C1B18]/25 bg-[#FAF8F3] text-xs font-medium hover:border-[#1C1B18] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
