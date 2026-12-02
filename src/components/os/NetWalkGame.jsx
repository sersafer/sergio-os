"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Lock, RotateCw } from "lucide-react";
import { getPortfolioData } from "@/data/portfolio";

const monoStyle = {
  fontFamily: "var(--font-os-mono), ui-monospace, monospace",
};

const STATS_STORAGE_KEY = "sergioos.netwalk.v1";

// Orthogonal edge bitmasks: North, East, South, West
const N = 1;
const E = 2;
const S = 4;
const W = 8;

const DIRS = [
  { bit: N, opp: S, dr: -1, dc: 0 },
  { bit: E, opp: W, dr: 0, dc: 1 },
  { bit: S, opp: N, dr: 1, dc: 0 },
  { bit: W, opp: E, dr: 0, dc: -1 },
];

function popcount(mask) {
  return (
    (mask & N ? 1 : 0) +
    (mask & E ? 1 : 0) +
    (mask & S ? 1 : 0) +
    (mask & W ? 1 : 0)
  );
}

function rotateCW(mask) {
  return (
    ((mask & N) << 1) |
    ((mask & E) << 1) |
    ((mask & S) << 1) |
    ((mask & W) >> 3)
  );
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function nextRandom() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function analyzeTopology(size, tiles) {
  const total = size * size;
  const rootR = Math.floor(size / 2);
  const rootC = Math.floor(size / 2);
  const rootIdx = rootR * size + rootC;

  const powered = new Set([rootIdx]);
  const parent = new Int32Array(total).fill(-1);
  const loopNodes = new Set();
  const queue = [rootIdx];
  let hasLoop = false;

  for (let q = 0; q < queue.length; q += 1) {
    const u = queue[q];
    const r = Math.floor(u / size);
    const c = u % size;
    const mask = tiles[u];

    for (let i = 0; i < DIRS.length; i += 1) {
      const d = DIRS[i];
      if ((mask & d.bit) === 0) continue;
      const nr = r + d.dr;
      const nc = c + d.dc;
      if (nr < 0 || nr >= size || nc < 0 || nc >= size) continue;
      const v = nr * size + nc;
      if ((tiles[v] & d.opp) === 0) continue;

      if (!powered.has(v)) {
        powered.add(v);
        parent[v] = u;
        queue.push(v);
      } else if (v !== parent[u]) {
        hasLoop = true;
        loopNodes.add(u);
        loopNodes.add(v);
      }
    }
  }

  let looseEnds = 0;
  for (let u = 0; u < total; u += 1) {
    const r = Math.floor(u / size);
    const c = u % size;
    const mask = tiles[u];
    for (let i = 0; i < DIRS.length; i += 1) {
      const d = DIRS[i];
      if ((mask & d.bit) === 0) continue;
      const nr = r + d.dr;
      const nc = c + d.dc;
      if (nr < 0 || nr >= size || nc < 0 || nc >= size) {
        looseEnds += 1;
      } else {
        const v = nr * size + nc;
        if ((tiles[v] & d.opp) === 0) looseEnds += 1;
      }
    }
  }

  return {
    rootIdx,
    powered,
    loopNodes,
    hasLoop,
    looseEnds,
    solved: powered.size === total && !hasLoop && looseEnds === 0,
  };
}

function generateNetWalk(size, seed) {
  const rng = mulberry32(seed);
  const total = size * size;
  const rootR = Math.floor(size / 2);
  const rootC = Math.floor(size / 2);
  const rootIdx = rootR * size + rootC;

  const visited = new Uint8Array(total);
  const solution = new Uint8Array(total);
  visited[rootIdx] = 1;
  let visitedCount = 1;
  let lastAdded = rootIdx;

  while (visitedCount < total) {
    // Prefer edges from nodes with degree < 3 so we avoid rotation-invariant 4-way crosses
    const collectEdges = (maxDeg, onlyFrom = -1) => {
      const edges = [];
      const start = onlyFrom >= 0 ? onlyFrom : 0;
      const end = onlyFrom >= 0 ? onlyFrom + 1 : total;
      for (let u = start; u < end; u += 1) {
        if (!visited[u] || popcount(solution[u]) >= maxDeg) continue;
        const r = Math.floor(u / size);
        const c = u % size;
        for (let i = 0; i < DIRS.length; i += 1) {
          const d = DIRS[i];
          const nr = r + d.dr;
          const nc = c + d.dc;
          if (nr < 0 || nr >= size || nc < 0 || nc >= size) continue;
          const v = nr * size + nc;
          if (!visited[v]) edges.push({ u, v, d });
        }
      }
      return edges;
    };

    let candidates = [];
    // Ensure CORE router branches in at least 2 directions
    if (popcount(solution[rootIdx]) < 2) {
      candidates = collectEdges(3, rootIdx);
    }
    if (candidates.length === 0 && rng() < 0.58) {
      candidates = collectEdges(3, lastAdded);
    }
    if (candidates.length === 0) {
      candidates = collectEdges(3);
    }
    if (candidates.length === 0) {
      candidates = collectEdges(4);
    }

    const pick = candidates[Math.floor(rng() * candidates.length)];
    solution[pick.u] |= pick.d.bit;
    solution[pick.v] |= pick.d.opp;
    visited[pick.v] = 1;
    lastAdded = pick.v;
    visitedCount += 1;
  }

  // Scramble tile orientations
  const tiles = Array.from(solution);
  for (let i = 0; i < total; i += 1) {
    const m = tiles[i];
    const isStraight = m === (N | S) || m === (E | W);
    let turns = 0;
    if (isStraight) {
      turns = rng() < 0.65 ? 1 : 0;
    } else {
      turns = rng() < 0.85 ? 1 + Math.floor(rng() * 3) : 0;
    }
    let next = m;
    for (let t = 0; t < turns; t += 1) next = rotateCW(next);
    tiles[i] = next;
  }

  // Guarantee the initial board never starts already converged
  if (analyzeTopology(size, tiles).solved) {
    tiles[rootIdx] = rotateCW(tiles[rootIdx]);
  }

  return tiles;
}

const INITIAL_SEED_5 = 20260505;
const INITIAL_TILES_5 = generateNetWalk(5, INITIAL_SEED_5);

function createFreshSeed() {
  return ((Date.now() & 0xffffffff) ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
}

function TileGlyph({ mask, isRoot, isPowered, isLooped, isLocked }) {
  const deg = popcount(mask);
  const strokeColor = isPowered ? "#C24E27" : "#1C1B18";
  const strokeOpacity = isPowered ? 1 : 0.34;
  const strokeWidth = isPowered ? 4.2 : 3.6;

  return (
    <svg viewBox="0 0 40 40" className="w-full h-full block" aria-hidden="true">
      {/* Subtle locked corner ticks */}
      {isLocked && (
        <g stroke="#1C1B18" strokeOpacity="0.45" strokeWidth="1.2">
          <path d="M3 7V3H7" fill="none" />
          <path d="M33 3H37V7" fill="none" />
          <path d="M3 33V37H7" fill="none" />
          <path d="M33 37H37V33" fill="none" />
        </g>
      )}

      {/* Orthogonal wire arms */}
      <g
        stroke={strokeColor}
        strokeOpacity={strokeOpacity}
        strokeWidth={strokeWidth}
        strokeLinecap="square"
        strokeDasharray={isLooped ? "3 2.5" : undefined}
      >
        {(mask & N) !== 0 && <line x1="20" y1="0" x2="20" y2="20" />}
        {(mask & E) !== 0 && <line x1="20" y1="20" x2="40" y2="20" />}
        {(mask & S) !== 0 && <line x1="20" y1="20" x2="20" y2="40" />}
        {(mask & W) !== 0 && <line x1="0" y1="20" x2="20" y2="20" />}
      </g>

      {/* Center node graphic */}
      {isRoot ? (
        <g>
          <rect
            x="10.5"
            y="10.5"
            width="19"
            height="19"
            fill="#1C1B18"
            stroke="#1C1B18"
            strokeWidth="1.2"
          />
          <rect x="14" y="14" width="12" height="12" fill="#FAF8F3" />
          <rect x="17" y="17" width="6" height="6" fill="#C24E27" />
        </g>
      ) : deg === 1 ? (
        /* Leaf endpoint terminal */
        <g>
          <rect
            x="12.5"
            y="12.5"
            width="15"
            height="15"
            fill={isPowered ? "#FAF8F3" : "#EFECE3"}
            stroke={isPowered ? "#1C1B18" : "#1C1B18"}
            strokeOpacity={isPowered ? 1 : 0.65}
            strokeWidth="1.6"
          />
          <rect
            x="16.5"
            y="16.5"
            width="7"
            height="7"
            fill={isPowered ? "#C24E27" : "#1C1B18"}
            fillOpacity={isPowered ? 1 : 0.28}
          />
        </g>
      ) : (
        /* Clean orthogonal junction solder dot */
        <rect
          x="17.5"
          y="17.5"
          width="5"
          height="5"
          fill={isPowered ? "#C24E27" : "#1C1B18"}
          fillOpacity={isPowered ? 1 : 0.42}
        />
      )}
    </svg>
  );
}

export function NetWalkGameApp({ data, onPlayTone }) {
  const locale = data || getPortfolioData("en");
  const t = locale.ui.netwalk;

  const [size, setSize] = useState(5);
  const [tiles, setTiles] = useState(() => [...INITIAL_TILES_5]);
  const [locked, setLocked] = useState(() => new Array(25).fill(false));
  const [moves, setMoves] = useState(0);
  const [mode, setMode] = useState("rotate"); // "rotate" | "lock"
  const [boardWon, setBoardWon] = useState(false);
  const [stats, setStats] = useState({ best5: null, best7: null, wins: 0 });

  // Hydrate saved records from localStorage safely under React 19 StrictMode
  useEffect(() => {
    if (typeof window === "undefined") return;
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const raw = window.localStorage.getItem(STATS_STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        setStats({
          best5: typeof parsed.best5 === "number" ? parsed.best5 : null,
          best7: typeof parsed.best7 === "number" ? parsed.best7 : null,
          wins: typeof parsed.wins === "number" ? parsed.wins : 0,
        });
      } catch {
        // Ignore storage errors
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const persistStats = useCallback((nextStats) => {
    setStats(nextStats);
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(nextStats));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const analysis = useMemo(() => analyzeTopology(size, tiles), [size, tiles]);

  const startNewBoard = useCallback(
    (nextSize = size) => {
      if (onPlayTone) onPlayTone(760);
      const nextTiles = generateNetWalk(nextSize, createFreshSeed());
      setSize(nextSize);
      setTiles(nextTiles);
      setLocked(new Array(nextSize * nextSize).fill(false));
      setMoves(0);
      setBoardWon(false);
    },
    [size, onPlayTone]
  );

  const toggleTileLock = useCallback(
    (idx) => {
      if (boardWon) return;
      if (onPlayTone) onPlayTone(540);
      setLocked((prev) => {
        const next = [...prev];
        next[idx] = !next[idx];
        return next;
      });
    },
    [boardWon, onPlayTone]
  );

  const handleTileClick = useCallback(
    (idx) => {
      if (boardWon) return;
      if (mode === "lock") {
        toggleTileLock(idx);
        return;
      }
      if (locked[idx]) {
        if (onPlayTone) onPlayTone(320);
        return;
      }

      const nextTiles = [...tiles];
      nextTiles[idx] = rotateCW(nextTiles[idx]);
      const nextMoves = moves + 1;
      const nextAnalysis = analyzeTopology(size, nextTiles);

      setTiles(nextTiles);
      setMoves(nextMoves);

      if (nextAnalysis.solved) {
        setBoardWon(true);
        if (onPlayTone) {
          onPlayTone(560);
          setTimeout(() => onPlayTone(720), 70);
          setTimeout(() => onPlayTone(940), 145);
        }
        const key = size === 5 ? "best5" : "best7";
        const currentBest = stats[key];
        const nextBest =
          currentBest === null ? nextMoves : Math.min(currentBest, nextMoves);
        persistStats({
          ...stats,
          [key]: nextBest,
          wins: stats.wins + 1,
        });
      } else if (nextAnalysis.hasLoop) {
        if (onPlayTone) onPlayTone(410);
      } else if (onPlayTone) {
        onPlayTone(nextAnalysis.powered.size > analysis.powered.size ? 840 : 680);
      }
    },
    [
      boardWon,
      mode,
      locked,
      tiles,
      moves,
      size,
      stats,
      analysis.powered.size,
      onPlayTone,
      persistStats,
      toggleTileLock,
    ]
  );

  const currentBest = size === 5 ? stats.best5 : stats.best7;
  const totalNodes = size * size;
  const linkedCount = analysis.powered.size;

  const statusText = analysis.solved
    ? t.statusConverged
    : analysis.hasLoop
    ? t.statusLoop
    : t.statusRouting;

  return (
    <div className="h-full flex flex-col bg-[#FAF8F3] text-[#1C1B18] select-none">
      {/* Top Warm Charcoal Telemetry Header (Matches NetOps.mon) */}
      <div
        style={monoStyle}
        className="bg-[#171614] text-[#ECE8DC] px-3.5 py-2.5 border-b border-[#1C1B18] space-y-2 shrink-0"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[9.5px] uppercase tracking-[0.12em] text-[#D97745] font-semibold truncate">
            {t.headerTag}
          </span>
          <span
            className={`px-1.5 py-0.5 text-[9px] uppercase tracking-wider shrink-0 ${
              analysis.solved
                ? "bg-[#D97745] text-[#171614] font-semibold"
                : analysis.hasLoop
                ? "bg-[#C24E27] text-[#FAF8F3] font-semibold"
                : "bg-[#292723] text-[#C9C4B8] border border-white/15"
            }`}
          >
            {statusText}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-[#C9C4B8]">
          <div className="flex items-center gap-3">
            <span>
              {t.linkedLabel}:{" "}
              <strong className={analysis.solved ? "text-[#D97745]" : "text-[#FAF8F3]"}>
                {linkedCount}/{totalNodes}
              </strong>
            </span>
            <span>
              {t.movesLabel}: <strong className="text-[#FAF8F3]">{moves}</strong>
            </span>
          </div>
          <span>
            {t.bestLabel}:{" "}
            <strong className="text-[#ECE8DC]">
              {currentBest !== null ? currentBest : "—"}
            </strong>
          </span>
        </div>
      </div>

      {/* Compact Mechanical Control Strip */}
      <div
        style={monoStyle}
        className="px-3 py-2 bg-[#EFECE3] border-b border-[#1C1B18]/20 flex flex-wrap items-center justify-between gap-2 text-[10px] shrink-0"
      >
        {/* Grid size switcher */}
        <div className="inline-flex border border-[#1C1B18]">
          {[5, 7].map((dim) => (
            <button
              key={dim}
              type="button"
              onClick={() => startNewBoard(dim)}
              aria-pressed={size === dim}
              className={`px-2 py-0.5 cursor-pointer transition-colors ${
                dim === 7 ? "border-l border-[#1C1B18]" : ""
              } ${
                size === dim
                  ? "bg-[#1C1B18] text-[#FAF8F3] font-semibold"
                  : "bg-[#FAF8F3] text-[#1C1B18] hover:bg-[#E7E3D9]"
              }`}
            >
              {dim}×{dim}
            </button>
          ))}
        </div>

        {/* Rotate / Lock tool switcher (helpful on touch & desktop) */}
        <div className="inline-flex border border-[#1C1B18]">
          <button
            type="button"
            onClick={() => {
              if (onPlayTone) onPlayTone(740);
              setMode("rotate");
            }}
            aria-pressed={mode === "rotate"}
            className={`inline-flex items-center gap-1 px-2 py-0.5 cursor-pointer transition-colors ${
              mode === "rotate"
                ? "bg-[#1C1B18] text-[#FAF8F3] font-semibold"
                : "bg-[#FAF8F3] text-[#1C1B18] hover:bg-[#E7E3D9]"
            }`}
          >
            <RotateCw size={10} />
            <span>{t.modeRotate}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              if (onPlayTone) onPlayTone(660);
              setMode("lock");
            }}
            aria-pressed={mode === "lock"}
            className={`inline-flex items-center gap-1 px-2 py-0.5 border-l border-[#1C1B18] cursor-pointer transition-colors ${
              mode === "lock"
                ? "bg-[#C24E27] text-[#FAF8F3] font-semibold"
                : "bg-[#FAF8F3] text-[#1C1B18] hover:bg-[#E7E3D9]"
            }`}
          >
            <Lock size={10} />
            <span>{t.modeLock}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => startNewBoard(size)}
          className="px-2 py-0.5 bg-[#FAF8F3] border border-[#1C1B18] text-[#1C1B18] hover:bg-[#1C1B18] hover:text-[#FAF8F3] transition-colors cursor-pointer"
        >
          [{t.newTopology}]
        </button>
      </div>

      {/* Archival Drafting Matrix Canvas */}
      <div className="flex-1 min-h-0 overflow-y-auto p-3 flex flex-col items-center justify-center gap-2.5">
        <div
          className="w-full max-w-[316px] aspect-square bg-[#FAF8F3] border border-[#1C1B18] shadow-[3px_3px_0px_rgba(28,27,24,0.14)] grid"
          style={{
            gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${size}, minmax(0, 1fr))`,
          }}
        >
          {tiles.map((mask, idx) => {
            const isRoot = idx === analysis.rootIdx;
            const isPowered = analysis.powered.has(idx);
            const isLooped = analysis.loopNodes.has(idx);
            const isLocked = locked[idx];
            const row = Math.floor(idx / size) + 1;
            const col = (idx % size) + 1;

            return (
              <button
                key={`${size}-${idx}`}
                type="button"
                onClick={() => handleTileClick(idx)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  toggleTileLock(idx);
                }}
                aria-label={`${t.tileAria} ${row},${col}${
                  isRoot ? ` (${t.coreLabel})` : ""
                }${isLocked ? ` (${t.lockedLabel})` : ""}`}
                className={`relative p-0 border border-[#1C1B18]/14 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-[#C24E27] transition-colors cursor-pointer ${
                  isLocked
                    ? "bg-[#EFECE3]/90"
                    : isPowered
                    ? "bg-[#FAF8F3] hover:bg-[#F3EFE4]"
                    : "bg-[#FAF8F3] hover:bg-[#F3F0E7]"
                }`}
              >
                <TileGlyph
                  mask={mask}
                  isRoot={isRoot}
                  isPowered={isPowered}
                  isLooped={isLooped}
                  isLocked={isLocked}
                />
              </button>
            );
          })}
        </div>

        {/* Convergence Victory Strip (Zero Confetti / Editorial Print Style) */}
        {analysis.solved ? (
          <div
            style={monoStyle}
            className="w-full max-w-[316px] px-3 py-2 bg-[#171614] text-[#ECE8DC] border border-[#1C1B18] flex items-center justify-between gap-2 text-[10px]"
          >
            <span className="truncate">
              <strong className="text-[#D97745]">{t.victoryPrefix}</strong> ·{" "}
              {moves} {t.movesUnit}
            </span>
            <button
              type="button"
              onClick={() => startNewBoard(size)}
              className="px-2 py-0.5 bg-[#D97745] text-[#171614] font-semibold hover:bg-[#FAF8F3] transition-colors cursor-pointer shrink-0"
            >
              {t.nextTopology} →
            </button>
          </div>
        ) : (
          <p
            style={monoStyle}
            className="w-full max-w-[316px] text-[10px] text-[#6B675D] text-center leading-relaxed"
          >
            {t.objectiveHint}
          </p>
        )}
      </div>

      {/* Bottom Archival Status Bar */}
      <div
        style={monoStyle}
        className="h-6 px-3 border-t border-[#1C1B18]/20 bg-[#EFECE3] flex items-center justify-between gap-2 text-[9.5px] text-[#6B675D] shrink-0"
      >
        <span className="truncate">{t.controlsHint}</span>
        <span className="shrink-0">
          {t.winsLabel}: {stats.wins}
        </span>
      </div>
    </div>
  );
}
