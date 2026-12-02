"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { getPortfolioData, SYSTEM_COLOPHON } from "@/data/portfolio";
import { SystemEmblem } from "@/components/os/OSIcons";

const serifStyle = {
  fontFamily: "var(--font-os-serif), Georgia, serif",
};

const monoStyle = {
  fontFamily: "var(--font-os-mono), ui-monospace, monospace",
};

function asciiBar(meter = 10) {
  const filled = Math.max(0, Math.min(10, meter));
  return `[${"|".repeat(filled)}${"-".repeat(10 - filled)}]`;
}

/* ============================================================================
   1. NetOps.mon — 3-Layer Topology Monitor (Desk Accessory)
   ============================================================================ */
export function NetOpsMonApp({ data, onOpenApp, onOpenProject }) {
  const locale = data || getPortfolioData("en");
  const { netopsLayers, ui } = locale;
  const t = ui.netops;

  const [probeStep, setProbeStep] = useState(0); // 0 = idle, 1..3 = verified count
  const [probing, setProbing] = useState(false);
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const runProbe = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      setProbing(false);
      setProbeStep(netopsLayers.length);
      return;
    }

    setProbing(true);
    setProbeStep(0);

    netopsLayers.forEach((_, idx) => {
      const id = setTimeout(() => {
        setProbeStep(idx + 1);
        if (idx === netopsLayers.length - 1) {
          setProbing(false);
        }
      }, (idx + 1) * 150);
      timersRef.current.push(id);
    });
  };

  const handleLayerJump = (layer) => {
    if (layer.targetApp === "systems" && layer.targetProjectId && onOpenProject) {
      onOpenProject(layer.targetProjectId, layer.targetTab || "architecture");
    } else if (onOpenApp) {
      onOpenApp(layer.targetApp);
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#FAF8F3] text-[#1C1B18]">
      {/* Top Warm Charcoal Monitor Strip */}
      <div
        style={monoStyle}
        className="bg-[#171614] text-[#ECE8DC] px-3.5 py-2.5 border-b border-[#1C1B18] space-y-2 shrink-0"
      >
        <div className="text-[9.5px] uppercase tracking-[0.12em] text-[#D97745] font-semibold">
          {t.crtHeader}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[#C9C4B8]">
            <span>{t.nodeLabel}</span>
            <span className="text-[#66635B]">·</span>
            <span>{t.layersLabel}</span>
          </div>
          <button
            type="button"
            onClick={runProbe}
            disabled={probing}
            className="px-2 py-0.5 bg-[#292723] hover:bg-[#D97745] hover:text-[#171614] disabled:opacity-60 border border-white/15 text-[#FAF8F3] text-[10px] transition-colors cursor-pointer"
          >
            [{probing ? t.probing : t.runProbe}]
          </button>
        </div>
      </div>

      {/* 3 Clickable Architecture Layers */}
      <div className="flex-1 overflow-y-auto divide-y divide-[#1C1B18]/20">
        {netopsLayers.map((layer, idx) => {
          const isVerified = probeStep >= idx + 1;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => handleLayerJump(layer)}
              className="w-full text-left px-3.5 py-3 border-l-[3px] border-transparent hover:border-[#C24E27] hover:bg-[#F3F0E7] transition-colors cursor-pointer group space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    style={monoStyle}
                    className="text-[9.5px] uppercase tracking-wider px-1.5 py-0.5 bg-[#EFECE3] border border-[#1C1B18]/25 text-[#1C1B18] shrink-0"
                  >
                    {layer.code}
                  </span>
                  <span
                    style={monoStyle}
                    className={`text-[9.5px] uppercase font-semibold ${
                      isVerified ? "text-[#C24E27]" : "text-[#57544B]"
                    }`}
                  >
                    [{isVerified ? t.verified : layer.status}]
                  </span>
                </div>
                <span
                  style={monoStyle}
                  className="text-[10.5px] text-[#1C1B18] group-hover:text-[#C24E27] font-medium shrink-0"
                >
                  {t.inspect}
                </span>
              </div>

              <div className="text-[13px] font-semibold text-[#1C1B18] leading-snug">
                {layer.title}
              </div>

              <div className="text-[11.5px] text-[#57544B] leading-snug">
                {layer.summary}
              </div>

              <div
                style={monoStyle}
                className="pt-0.5 flex items-center justify-between text-[10px] text-[#757166]"
              >
                <span className={isVerified ? "text-[#C24E27]" : "text-[#1C1B18]"}>
                  {asciiBar(layer.meter)}
                </span>
                <span>{layer.id}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Honest Reference Status Bar */}
      <div
        style={monoStyle}
        className="h-6 px-3 border-t border-[#1C1B18]/20 bg-[#EFECE3] flex items-center justify-between text-[9.5px] text-[#6B675D] shrink-0"
      >
        <span className="truncate">{t.statusLeft}</span>
        <span className="shrink-0 ml-2">{t.statusRight}</span>
      </div>
    </div>
  );
}

/* ============================================================================
   2. Thesis.spec — SDD Monograph & Deterministic Gate Verifier
   ============================================================================ */
const VALID_PAYLOAD = {
  team_size: 10,
  max_consecutive_shifts: 4,
  solver_status: "OPTIMAL",
  arithmetic_by_llm: false,
};

const HALLUCINATED_PAYLOAD = {
  team_size: 10,
  max_consecutive_shifts: 7,
  solver_status: "SKIPPED",
  arithmetic_by_llm: false,
};

function evaluateSddGates(payload) {
  return [
    {
      gate: "G1",
      pass: payload.team_size === 10,
      detail: `team_size = ${payload.team_size} (expected 10)`,
    },
    {
      gate: "G2",
      pass: payload.max_consecutive_shifts <= 5,
      detail: `max_consecutive_shifts = ${payload.max_consecutive_shifts} (limit <= 5)`,
    },
    {
      gate: "G3",
      pass:
        payload.solver_status === "OPTIMAL" ||
        payload.solver_status === "FEASIBLE",
      detail: `solver_status = "${payload.solver_status}"`,
    },
    {
      gate: "G4",
      pass: payload.arithmetic_by_llm === false,
      detail: `arithmetic_by_llm = ${String(payload.arithmetic_by_llm)}`,
    },
  ];
}

export function ThesisSpecApp({ data, onOpenProject }) {
  const locale = data || getPortfolioData("en");
  const { sddComparison, sddContract, ui } = locale;
  const t = ui.thesis;

  const [scenario, setScenario] = useState("valid");
  const activePayload =
    scenario === "valid" ? VALID_PAYLOAD : HALLUCINATED_PAYLOAD;
  const gateResults = evaluateSddGates(activePayload);
  const allPass = gateResults.every((r) => r.pass);

  return (
    <div className="h-full flex flex-col bg-[#FAF8F3] text-[#1C1B18]">
      <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
        {/* Block A: Editorial Header */}
        <div className="pb-4 border-b border-[#1C1B18]/20 space-y-2">
          <div
            style={monoStyle}
            className="text-[10px] uppercase tracking-[0.12em] text-[#C24E27] font-medium"
          >
            {t.eyebrow}
          </div>
          <h2
            style={serifStyle}
            className="text-2xl sm:text-[30px] leading-[1.08] text-[#1C1B18]"
          >
            {t.headlinePre}{" "}
            <em className="italic text-[#C24E27]">{t.headlineItalic}</em>{" "}
            {t.headlinePost}
          </h2>
          <p className="text-[12.5px] leading-[1.6] text-[#45423B]">
            {t.subtitle}
          </p>
        </div>

        {/* Block B: Vibe Coding vs. Spec-Driven Development Comparison */}
        <div className="space-y-2">
          <div
            style={monoStyle}
            className="text-[10px] uppercase tracking-[0.12em] text-[#757166]"
          >
            {t.comparisonTitle}
          </div>
          <div className="border border-[#1C1B18] divide-y divide-[#1C1B18]/20 text-[12px]">
            <div
              style={monoStyle}
              className="hidden sm:grid sm:grid-cols-12 bg-[#EFECE3] text-[10px] uppercase tracking-wider text-[#57544B] font-semibold"
            >
              <div className="col-span-3 px-3 py-1.5 border-r border-[#1C1B18]/20">
                {t.colAxis}
              </div>
              <div className="col-span-4 px-3 py-1.5 border-r border-[#1C1B18]/20">
                {t.colVibe}
              </div>
              <div className="col-span-5 px-3 py-1.5 text-[#1C1B18] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#C24E27] shrink-0" />
                <span>{t.colSdd}</span>
              </div>
            </div>

            {sddComparison.map((row) => (
              <div
                key={row.axis}
                className="grid grid-cols-1 sm:grid-cols-12 bg-[#FAF8F3]"
              >
                <div
                  style={monoStyle}
                  className="sm:col-span-3 px-3 py-2 text-[10.5px] font-semibold uppercase tracking-wide text-[#1C1B18] bg-[#F3F0E7] sm:bg-transparent sm:border-r border-[#1C1B18]/15"
                >
                  {row.axis}
                </div>
                <div className="sm:col-span-4 px-3 py-2 text-[#57544B] sm:border-r border-[#1C1B18]/15">
                  <span
                    style={monoStyle}
                    className="sm:hidden text-[9.5px] uppercase text-[#757166] block mb-0.5"
                  >
                    {t.colVibe}
                  </span>
                  {row.vibe}
                </div>
                <div className="sm:col-span-5 px-3 py-2 text-[#1C1B18] font-medium border-t sm:border-t-0 border-[#1C1B18]/10 bg-[#FAF8F3]">
                  <span
                    style={monoStyle}
                    className="sm:hidden text-[9.5px] uppercase text-[#C24E27] block mb-0.5"
                  >
                    ■ {t.colSdd}
                  </span>
                  {row.sdd}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Block C: Deterministic Gate Simulator */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              style={monoStyle}
              className="text-[10px] uppercase tracking-[0.12em] text-[#757166]"
            >
              {t.simulatorTitle}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setScenario("valid")}
                style={monoStyle}
                className={`px-2.5 py-1 text-[10.5px] border transition-colors cursor-pointer ${
                  scenario === "valid"
                    ? "bg-[#1C1B18] text-[#FAF8F3] border-[#1C1B18]"
                    : "bg-[#EFECE3] text-[#1C1B18] border-[#1C1B18]/25 hover:border-[#1C1B18]"
                }`}
              >
                [{t.testValid}]
              </button>
              <button
                type="button"
                onClick={() => setScenario("hallucination")}
                style={monoStyle}
                className={`px-2.5 py-1 text-[10.5px] border transition-colors cursor-pointer ${
                  scenario === "hallucination"
                    ? "bg-[#C24E27] text-[#FAF8F3] border-[#C24E27]"
                    : "bg-[#EFECE3] text-[#1C1B18] border-[#1C1B18]/25 hover:border-[#C24E27]"
                }`}
              >
                [{t.injectHallucination}]
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Left: Spec Contract + Active Payload */}
            <div className="sm:col-span-5 bg-[#171614] border border-[#1C1B18] text-[#ECE8DC] p-3 flex flex-col justify-between gap-3">
              <div>
                <div
                  style={monoStyle}
                  className="text-[9.5px] uppercase tracking-wider text-[#D97745] pb-1.5 mb-2 border-b border-white/15"
                >
                  CONTRACT // {sddContract.specId}
                </div>
                <pre
                  style={monoStyle}
                  className="text-[10.5px] leading-[1.55] text-[#ECE8DC] whitespace-pre-wrap break-words"
                >
                  {sddContract.yaml}
                </pre>
              </div>
              <div className="pt-2 border-t border-white/15">
                <div
                  style={monoStyle}
                  className="text-[9px] uppercase tracking-wider text-[#8E897E] mb-1"
                >
                  {t.activePayload}
                </div>
                <pre
                  style={monoStyle}
                  className="text-[10px] leading-[1.45] text-[#C9C4B8] whitespace-pre-wrap"
                >
                  {JSON.stringify(activePayload, null, 2)}
                </pre>
              </div>
            </div>

            {/* Right: Deterministic Gate Evaluation Log */}
            <div className="sm:col-span-7 bg-[#F3F0E7] border border-[#1C1B18]/25 p-3 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                {sddContract.checks.map((check, idx) => {
                  const res = gateResults[idx];
                  return (
                    <div
                      key={check.gate}
                      className="p-2 bg-[#FAF8F3] border border-[#1C1B18]/15 space-y-0.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11.5px] font-semibold text-[#1C1B18]">
                          <span
                            style={monoStyle}
                            className="text-[10px] text-[#757166] mr-1.5"
                          >
                            {check.gate}
                          </span>
                          {check.label}
                        </span>
                        <span
                          style={monoStyle}
                          className={`text-[10px] font-semibold px-1.5 py-0.5 shrink-0 ${
                            res.pass
                              ? "bg-[#1C1B18] text-[#FAF8F3]"
                              : "bg-[#C24E27] text-[#FAF8F3]"
                          }`}
                        >
                          {res.pass ? "[PASS]" : "[FAIL]"}
                        </span>
                      </div>
                      <div
                        style={monoStyle}
                        className={`text-[10px] ${
                          res.pass ? "text-[#57544B]" : "text-[#C24E27] font-medium"
                        }`}
                      >
                        {res.detail}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                style={monoStyle}
                className={`px-3 py-2 text-[10.5px] font-semibold border ${
                  allPass
                    ? "bg-[#1C1B18] text-[#FAF8F3] border-[#1C1B18]"
                    : "bg-[#C24E27] text-[#FAF8F3] border-[#C24E27]"
                }`}
              >
                [{allPass ? t.passVerdict : t.failVerdict}]
              </div>
            </div>
          </div>

          {onOpenProject && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() =>
                  onOpenProject("ortools-shift-planner", "architecture")
                }
                style={monoStyle}
                className="text-[11px] font-medium text-[#1C1B18] hover:text-[#C24E27] underline underline-offset-4 cursor-pointer"
              >
                {t.inspectSys02}
              </button>
            </div>
          )}
        </div>
      </div>

      <div
        style={monoStyle}
        className="h-6 px-3 border-t border-[#1C1B18]/20 bg-[#EFECE3] flex items-center justify-between text-[10px] text-[#6B675D] shrink-0"
      >
        <span>{t.statusLeft}</span>
        <span>{t.statusRight}</span>
      </div>
    </div>
  );
}

/* ============================================================================
   3. About SergioOS — Classic System 7 Colophon Modal Window
   ============================================================================ */
export function AboutSergioOSApp({ data, onOpenApp }) {
  const locale = data || getPortfolioData("en");
  const t = locale.ui.about;
  const colophon = locale.ui.colophon || SYSTEM_COLOPHON;

  const rows = [
    [t.architecture, colophon.architecture],
    [t.typography, SYSTEM_COLOPHON.typography],
    [t.audioEngine, colophon.audioEngine],
    [t.loadedModules, colophon.modules],
  ];

  return (
    <div className="h-full flex flex-col justify-between bg-[#FAF8F3] text-[#1C1B18] p-5 overflow-y-auto">
      <div className="space-y-4">
        <div className="flex items-center gap-3.5 pb-3 border-b border-[#1C1B18]/20">
          <SystemEmblem className="w-11 h-11 shrink-0" />
          <div>
            <h2
              style={serifStyle}
              className="text-[28px] leading-none text-[#1C1B18]"
            >
              {SYSTEM_COLOPHON.osName}
            </h2>
            <p
              style={monoStyle}
              className="text-[10.5px] text-[#C24E27] mt-1 uppercase tracking-wider"
            >
              {t.versionPrefix} {SYSTEM_COLOPHON.version} · {colophon.edition}
            </p>
          </div>
        </div>

        {/* Classic System 7 Spec / Memory Table */}
        <dl className="bg-[#EFECE3] border border-[#1C1B18]/25 divide-y divide-[#1C1B18]/15 text-[11.5px]">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="px-3 py-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
            >
              <dt
                style={monoStyle}
                className="text-[10px] uppercase tracking-wider text-[#6B675D] shrink-0"
              >
                {label}
              </dt>
              <dd className="text-[#1C1B18] sm:text-right font-medium">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="pt-4 mt-4 border-t border-[#1C1B18]/15 space-y-2.5">
        <p style={monoStyle} className="text-[10px] text-[#6B675D]">
          {t.credits}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenApp("readme")}
            className="px-3 py-1.5 bg-[#1C1B18] text-[#FAF8F3] text-xs font-medium hover:bg-[#C24E27] transition-colors cursor-pointer"
          >
            {t.openReadme}
          </button>
          <button
            type="button"
            onClick={() => onOpenApp("control")}
            style={monoStyle}
            className="px-3 py-1.5 border border-[#1C1B18]/30 bg-[#EFECE3] text-[#1C1B18] text-[11px] hover:border-[#1C1B18] transition-colors cursor-pointer"
          >
            {t.openControl}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   4. Control Panel — Classic CDEV Preferences Window
   ============================================================================ */
export function ControlPanelApp({
  data,
  wallpapers,
  wallpaperIdx,
  onSelectWallpaper,
  sfx,
  onToggleSfx,
  showNote,
  onToggleNote,
  lang,
  onSetLang,
  readerMode,
  onToggleReaderMode,
  onResetDesktop,
}) {
  const locale = data || getPortfolioData("en");
  const t = locale.ui.control;

  return (
    <div className="h-full flex flex-col bg-[#FAF8F3] text-[#1C1B18]">
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {/* 01 Surface Swatches */}
        <section className="space-y-2">
          <h3
            style={monoStyle}
            className="text-[10px] uppercase tracking-[0.12em] text-[#757166]"
          >
            {t.surfaceSection}
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {wallpapers.map((wp, idx) => {
              const active = idx === wallpaperIdx;
              return (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => onSelectWallpaper(idx)}
                  aria-pressed={active}
                  className={`p-2 border text-left flex items-center gap-2.5 transition-colors cursor-pointer ${
                    active
                      ? "border-[#1C1B18] bg-[#EFECE3]"
                      : "border-[#1C1B18]/20 bg-[#FAF8F3] hover:border-[#1C1B18]"
                  }`}
                >
                  <span
                    style={wp.style}
                    className={`w-6 h-6 border shrink-0 relative ${
                      active ? "border-[#C24E27] border-2" : "border-[#1C1B18]"
                    }`}
                  >
                    {active && (
                      <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#C24E27]" />
                    )}
                  </span>
                  <span className="text-xs font-medium text-[#1C1B18] truncate">
                    {wp.names?.[lang] || wp.name}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 02 Audio & Sticky Note Checkboxes */}
        <section className="pt-3 border-t border-[#1C1B18]/15 space-y-2.5">
          <h3
            style={monoStyle}
            className="text-[10px] uppercase tracking-[0.12em] text-[#757166]"
          >
            {t.audioSection}
          </h3>
          <button
            type="button"
            role="checkbox"
            aria-checked={sfx}
            onClick={() => onToggleSfx(!sfx)}
            className="w-full flex items-center gap-2.5 text-left text-xs text-[#1C1B18] cursor-pointer group"
          >
            <span
              className={`w-4 h-4 border border-[#1C1B18] flex items-center justify-center shrink-0 ${
                sfx ? "bg-[#1C1B18] text-[#FAF8F3]" : "bg-[#FAF8F3]"
              }`}
            >
              {sfx && <Check size={11} strokeWidth={2.5} />}
            </span>
            <span className="group-hover:text-[#C24E27] transition-colors">
              {t.enableSfx}
            </span>
          </button>

          <button
            type="button"
            role="checkbox"
            aria-checked={showNote}
            onClick={() => onToggleNote(!showNote)}
            className="w-full flex items-center gap-2.5 text-left text-xs text-[#1C1B18] cursor-pointer group"
          >
            <span
              className={`w-4 h-4 border border-[#1C1B18] flex items-center justify-center shrink-0 ${
                showNote ? "bg-[#1C1B18] text-[#FAF8F3]" : "bg-[#FAF8F3]"
              }`}
            >
              {showNote && <Check size={11} strokeWidth={2.5} />}
            </span>
            <span className="group-hover:text-[#C24E27] transition-colors">
              {t.showNote}
            </span>
          </button>
        </section>

        {/* 03 Interface Language */}
        <section className="pt-3 border-t border-[#1C1B18]/15 space-y-2">
          <h3
            style={monoStyle}
            className="text-[10px] uppercase tracking-[0.12em] text-[#757166]"
          >
            {t.languageSection}
          </h3>
          <div className="inline-flex border border-[#1C1B18]">
            {[
              { id: "en", label: "English (EN)" },
              { id: "es", label: "Español (ES)" },
            ].map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={lang === item.id}
                onClick={() => onSetLang(item.id)}
                style={monoStyle}
                className={`px-3 py-1.5 text-[11px] cursor-pointer transition-colors ${
                  idx > 0 ? "border-l border-[#1C1B18]" : ""
                } ${
                  lang === item.id
                    ? "bg-[#1C1B18] text-[#FAF8F3] font-semibold"
                    : "bg-[#FAF8F3] text-[#1C1B18] hover:bg-[#EFECE3]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p style={monoStyle} className="text-[10px] text-[#6B675D]">
            {t.languageHint}
          </p>
        </section>

        {/* 04 Reading Mode & Layout Actions */}
        <section className="pt-3 border-t border-[#1C1B18]/15 space-y-2">
          <h3
            style={monoStyle}
            className="text-[10px] uppercase tracking-[0.12em] text-[#757166]"
          >
            {t.modeSection}
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onToggleReaderMode}
              className="px-3 py-1.5 bg-[#1C1B18] text-[#FAF8F3] text-xs font-medium hover:bg-[#C24E27] transition-colors cursor-pointer"
            >
              {readerMode ? t.switchDesktop : t.switchReader}
            </button>
            <button
              type="button"
              onClick={onResetDesktop}
              style={monoStyle}
              className="px-3 py-1.5 border border-[#1C1B18]/30 bg-[#EFECE3] text-[#1C1B18] text-[11px] hover:border-[#1C1B18] transition-colors cursor-pointer"
            >
              {t.resetPositions}
            </button>
          </div>
        </section>
      </div>

      <div
        style={monoStyle}
        className="h-6 px-3 border-t border-[#1C1B18]/20 bg-[#EFECE3] flex items-center justify-between text-[10px] text-[#6B675D] shrink-0"
      >
        <span>{t.statusLeft}</span>
        <span>{t.statusRight}</span>
      </div>
    </div>
  );
}
