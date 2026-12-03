"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

const monoStyle = {
  fontFamily: "var(--font-os-mono), ui-monospace, monospace",
};

function DiagramNode({
  clipId,
  node,
  x,
  y,
  w,
  h,
  selected,
  hovered,
  onSelect,
  onHover,
}) {
  const isAccent = Boolean(node.accent);
  const fill = selected ? "#1C1B18" : "#EFECE3";
  const stroke = selected || hovered || isAccent ? "#C24E27" : "#1C1B18";
  const strokeWidth = selected || hovered ? 1.8 : 1.5;
  const titleColor = selected ? "#FAF8F3" : "#1C1B18";
  const subColor = selected ? "#C9C4B8" : "#57544B";
  const codeColor = selected
    ? "#D97745"
    : isAccent
    ? "#C24E27"
    : "#757166";

  const innerWidth = Math.max(60, w - 16);
  const labelLen = Math.max(1, (node.label || "").length);
  const subLen = Math.max(1, (node.sublabel || "").length);
  const labelFontSize = Math.min(10.5, Math.max(8.4, innerWidth / (labelLen * 0.62)));
  const subFontSize = Math.min(8.2, Math.max(6.8, innerWidth / (subLen * 0.63)));

  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={`${node.code}: ${node.label} — ${node.sublabel}`}
      onClick={() => onSelect(node.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(node.id);
        }
      }}
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(node.id)}
      onBlur={() => onHover(null)}
      style={{ cursor: "pointer", outline: "none" }}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x={x + 2} y={y + 2} width={w - 4} height={h - 4} />
        </clipPath>
      </defs>
      {/* Hard offset archival shadow on hover/selection/accent */}
      {(selected || hovered || isAccent) && (
        <rect
          x={x + 2.5}
          y={y + 2.5}
          width={w}
          height={h}
          fill="#1C1B18"
          fillOpacity={selected ? 0.24 : 0.16}
        />
      )}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
      {/* Top-right core indicator square for accent/selected node */}
      {(isAccent || selected) && (
        <rect
          x={x + w - 9}
          y={y + 6}
          width={4}
          height={4}
          fill={selected ? "#D97745" : "#C24E27"}
        />
      )}
      <g clipPath={`url(#${clipId})`}>
        <text
          x={x + 8}
          y={y + 16}
          fill={codeColor}
          fontSize="8.2"
          fontWeight="600"
          fontFamily="var(--font-os-mono), ui-monospace, monospace"
        >
          {node.code}
        </text>
        <text
          x={x + 8}
          y={y + 33}
          fill={titleColor}
          fontSize={labelFontSize.toFixed(2)}
          fontWeight="600"
          fontFamily="var(--font-os-sans), sans-serif"
        >
          {node.label}
        </text>
        <text
          x={x + 8}
          y={y + 49}
          fill={subColor}
          fontSize={subFontSize.toFixed(2)}
          fontFamily="var(--font-os-mono), ui-monospace, monospace"
        >
          {node.sublabel}
        </text>
      </g>
    </g>
  );
}

export function ArchitectureDiagram({ project, labels }) {
  const arch = project?.architecture;
  const [selectedByProject, setSelectedByProject] = useState({});
  const [hoveredId, setHoveredId] = useState(null);

  if (!arch || !arch.nodes?.length) return null;

  const activeNodeId = selectedByProject[project.id] || arch.defaultNodeId;
  const activeNode =
    arch.nodes.find((n) => n.id === activeNodeId) || arch.nodes[0];

  const handleSelect = (nodeId) => {
    setSelectedByProject((prev) => ({ ...prev, [project.id]: nodeId }));
  };

  const nodeMap = {};
  arch.nodes.forEach((n) => {
    nodeMap[n.id] = n;
  });

  const markerId = `arrow-${project.id}`;
  const accentMarkerId = `arrow-accent-${project.id}`;

  return (
    <div className="space-y-3">
      {/* Framed Archival Schematic Canvas */}
      <div className="border border-[#1C1B18] bg-[#FAF8F3]">
        <div
          style={monoStyle}
          className="px-3 py-1.5 border-b border-[#1C1B18]/20 bg-[#EFECE3] flex flex-wrap items-center justify-between gap-2 text-[9.5px] uppercase tracking-[0.11em] text-[#57544B]"
        >
          <span>
            <strong className="text-[#C24E27]">{arch.figureCode}</strong> {"//"}{" "}
            {labels.schematicHeader}
          </span>
          <span className="text-[#1C1B18]">{project.code}</span>
        </div>

        <div
          className="p-2.5 sm:p-3 overflow-hidden"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(28,27,24,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,27,24,0.05) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        >
          <svg
            viewBox={
              arch.diagramType === "hermes-gateway"
                ? "0 0 540 214"
                : "0 0 620 220"
            }
            className="w-full h-auto block"
            role="img"
            aria-label={`${arch.figureCode} ${project.name}`}
          >
            <defs>
              <marker
                id={markerId}
                viewBox="0 0 8 8"
                refX="7"
                refY="4"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 7 4 L 0 7 Z" fill="#1C1B18" />
              </marker>
              <marker
                id={accentMarkerId}
                viewBox="0 0 8 8"
                refX="7"
                refY="4"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 7 4 L 0 7 Z" fill="#C24E27" />
              </marker>
            </defs>

            {/* SYS-01 (FIG.02): Hermes Distributed ARM64 Gateway */}
            {arch.diagramType === "hermes-gateway" && (
              <>
                {/* Edge -> Gateway */}
                <line
                  x1="154"
                  y1="107"
                  x2="205"
                  y2="107"
                  stroke="#1C1B18"
                  strokeWidth="1.5"
                  markerEnd={`url(#${markerId})`}
                />
                <text
                  x="179"
                  y="98"
                  textAnchor="middle"
                  fill="#57544B"
                  fontSize="7.5"
                  fontFamily="var(--font-os-mono), ui-monospace, monospace"
                >
                  HTTPS/CORS
                </text>

                {/* Gateway <-> Desktop (top right) */}
                <path
                  d="M 342 94 H 366 V 54 H 386"
                  fill="none"
                  stroke="#C24E27"
                  strokeWidth="1.5"
                  markerStart={`url(#${accentMarkerId})`}
                  markerEnd={`url(#${accentMarkerId})`}
                />
                <text
                  x="366"
                  y="44"
                  textAnchor="middle"
                  fill="#C24E27"
                  fontSize="7.5"
                  fontWeight="600"
                  fontFamily="var(--font-os-mono), ui-monospace, monospace"
                >
                  GATEWAY IPC
                </text>

                {/* Gateway <-> Telegram (bottom right) */}
                <path
                  d="M 342 120 H 366 V 160 H 386"
                  fill="none"
                  stroke="#1C1B18"
                  strokeWidth="1.5"
                  strokeDasharray="4 2.5"
                  markerStart={`url(#${markerId})`}
                  markerEnd={`url(#${markerId})`}
                />
                <text
                  x="366"
                  y="179"
                  textAnchor="middle"
                  fill="#57544B"
                  fontSize="7.5"
                  fontFamily="var(--font-os-mono), ui-monospace, monospace"
                >
                  FALLBACK
                </text>

                {/* Control plane boundary box */}
                <rect
                  x="198"
                  y="62"
                  width="150"
                  height="96"
                  fill="none"
                  stroke="#C24E27"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                  strokeOpacity="0.6"
                />
                <text
                  x="273"
                  y="74"
                  textAnchor="middle"
                  fill="#C24E27"
                  fontSize="7.5"
                  fontWeight="600"
                  fontFamily="var(--font-os-mono), ui-monospace, monospace"
                >
                  CONTROL PLANE · SYSTEMD
                </text>

                <DiagramNode
                  clipId={`clip-${project.id}-edge`}
                  node={nodeMap.edge}
                  x={16}
                  y={79}
                  w={138}
                  h={58}
                  selected={activeNode.id === "edge"}
                  hovered={hoveredId === "edge"}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                />
                <DiagramNode
                  clipId={`clip-${project.id}-gateway`}
                  node={nodeMap.gateway}
                  x={206}
                  y={80}
                  w={136}
                  h={60}
                  selected={activeNode.id === "gateway"}
                  hovered={hoveredId === "gateway"}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                />
                <DiagramNode
                  clipId={`clip-${project.id}-desktop`}
                  node={nodeMap.desktop}
                  x={388}
                  y={25}
                  w={138}
                  h={58}
                  selected={activeNode.id === "desktop"}
                  hovered={hoveredId === "desktop"}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                />
                <DiagramNode
                  clipId={`clip-${project.id}-telegram`}
                  node={nodeMap.telegram}
                  x={388}
                  y={131}
                  w={138}
                  h={58}
                  selected={activeNode.id === "telegram"}
                  hovered={hoveredId === "telegram"}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                />
              </>
            )}

            {/* SYS-02 (FIG.03): Neuro-Symbolic LLM + OR-Tools CP-SAT */}
            {arch.diagramType === "ortools-pipeline" && (
              <>
                {/* N1 -> N2 */}
                <line
                  x1="146"
                  y1="82"
                  x2="162"
                  y2="82"
                  stroke="#1C1B18"
                  strokeWidth="1.5"
                  markerEnd={`url(#${markerId})`}
                />
                {/* N2 -> N3 */}
                <line
                  x1="300"
                  y1="82"
                  x2="316"
                  y2="82"
                  stroke="#C24E27"
                  strokeWidth="1.5"
                  markerEnd={`url(#${accentMarkerId})`}
                />
                <text
                  x="308"
                  y="42"
                  textAnchor="middle"
                  fill="#C24E27"
                  fontSize="7"
                  fontWeight="600"
                  fontFamily="var(--font-os-mono), ui-monospace, monospace"
                >
                  JSON
                </text>
                {/* N3 -> N4 */}
                <line
                  x1="454"
                  y1="82"
                  x2="470"
                  y2="82"
                  stroke="#C24E27"
                  strokeWidth="1.5"
                  markerEnd={`url(#${accentMarkerId})`}
                />

                {/* Zero-hallucination header above N3 */}
                <text
                  x="386"
                  y="36"
                  textAnchor="middle"
                  fill="#C24E27"
                  fontSize="8"
                  fontWeight="600"
                  fontFamily="var(--font-os-mono), ui-monospace, monospace"
                >
                  HARD + &gt;10 SOFT RULES
                </text>

                {/* HITL Surgical Edit Return Loop (N4 -> N2 & N3) */}
                <path
                  d="M 540 114 V 170 H 232 V 116"
                  fill="none"
                  stroke="#1C1B18"
                  strokeWidth="1.4"
                  strokeDasharray="4 2.5"
                  markerEnd={`url(#${markerId})`}
                />
                <path
                  d="M 386 170 V 116"
                  fill="none"
                  stroke="#C24E27"
                  strokeWidth="1.4"
                  strokeDasharray="4 2.5"
                  markerEnd={`url(#${accentMarkerId})`}
                />
                <rect
                  x="278"
                  y="160"
                  width="216"
                  height="19"
                  fill="#FAF8F3"
                  stroke="#1C1B18"
                  strokeWidth="1"
                />
                <text
                  x="386"
                  y="172.5"
                  textAnchor="middle"
                  fill="#1C1B18"
                  fontSize="8"
                  fontWeight="600"
                  fontFamily="var(--font-os-mono), ui-monospace, monospace"
                >
                  HITL SURGICAL EDIT &amp; CONFLICT AUDIT
                </text>

                <DiagramNode
                  clipId={`clip-${project.id}-prompt`}
                  node={nodeMap.prompt}
                  x={10}
                  y={50}
                  w={136}
                  h={62}
                  selected={activeNode.id === "prompt"}
                  hovered={hoveredId === "prompt"}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                />
                <DiagramNode
                  clipId={`clip-${project.id}-llm-spec`}
                  node={nodeMap["llm-spec"]}
                  x={164}
                  y={50}
                  w={136}
                  h={62}
                  selected={activeNode.id === "llm-spec"}
                  hovered={hoveredId === "llm-spec"}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                />
                <DiagramNode
                  clipId={`clip-${project.id}-cpsat`}
                  node={nodeMap.cpsat}
                  x={318}
                  y={50}
                  w={136}
                  h={62}
                  selected={activeNode.id === "cpsat"}
                  hovered={hoveredId === "cpsat"}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                />
                <DiagramNode
                  clipId={`clip-${project.id}-export`}
                  node={nodeMap.export}
                  x={472}
                  y={50}
                  w={136}
                  h={62}
                  selected={activeNode.id === "export"}
                  hovered={hoveredId === "export"}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                />
              </>
            )}

            {/* SYS-03 (FIG.04): CityPom — Procedural 3D Pomodoro Diorama */}
            {arch.diagramType === "citypom-3d" && (
              <>
                <line
                  x1="146"
                  y1="82"
                  x2="162"
                  y2="82"
                  stroke="#1C1B18"
                  strokeWidth="1.5"
                  markerEnd={`url(#${markerId})`}
                />
                <line
                  x1="300"
                  y1="82"
                  x2="316"
                  y2="82"
                  stroke="#C24E27"
                  strokeWidth="1.5"
                  markerEnd={`url(#${accentMarkerId})`}
                />
                <line
                  x1="454"
                  y1="82"
                  x2="470"
                  y2="82"
                  stroke="#1C1B18"
                  strokeWidth="1.5"
                  markerEnd={`url(#${markerId})`}
                />

                {/* Charter & Harmony Progression Feedback Loop N4 -> N1 */}
                <path
                  d="M 540 114 V 170 H 78 V 116"
                  fill="none"
                  stroke="#C24E27"
                  strokeWidth="1.4"
                  strokeDasharray="4 2.5"
                  markerEnd={`url(#${accentMarkerId})`}
                />
                <rect
                  x="194"
                  y="160"
                  width="232"
                  height="19"
                  fill="#FAF8F3"
                  stroke="#C24E27"
                  strokeWidth="1"
                />
                <text
                  x="310"
                  y="172.5"
                  textAnchor="middle"
                  fill="#C24E27"
                  fontSize="8"
                  fontWeight="600"
                  fontFamily="var(--font-os-mono), ui-monospace, monospace"
                >
                  CHARTERS · HARMONY · STREAK LUCK LOOP
                </text>

                <text
                  x="310"
                  y="36"
                  textAnchor="middle"
                  fill="#57544B"
                  fontSize="8"
                  fontFamily="var(--font-os-mono), ui-monospace, monospace"
                >
                  PROCEDURAL THREE.JS PIPELINE · ZERO EXTERNAL ASSETS
                </text>

                <DiagramNode
                  clipId={`clip-${project.id}-timer`}
                  node={nodeMap.timer}
                  x={10}
                  y={50}
                  w={136}
                  h={62}
                  selected={activeNode.id === "timer"}
                  hovered={hoveredId === "timer"}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                />
                <DiagramNode
                  clipId={`clip-${project.id}-topology`}
                  node={nodeMap.topology}
                  x={164}
                  y={50}
                  w={136}
                  h={62}
                  selected={activeNode.id === "topology"}
                  hovered={hoveredId === "topology"}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                />
                <DiagramNode
                  clipId={`clip-${project.id}-diorama`}
                  node={nodeMap.diorama}
                  x={318}
                  y={50}
                  w={136}
                  h={62}
                  selected={activeNode.id === "diorama"}
                  hovered={hoveredId === "diorama"}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                />
                <DiagramNode
                  clipId={`clip-${project.id}-atlas`}
                  node={nodeMap.atlas}
                  x={472}
                  y={50}
                  w={136}
                  h={62}
                  selected={activeNode.id === "atlas"}
                  hovered={hoveredId === "atlas"}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                />
              </>
            )}

            {/* SYS-04 (FIG.05): Local-First Grocery Routing PWA */}
            {arch.diagramType === "compristranquis-local" && (
              <>
                <line
                  x1="146"
                  y1="82"
                  x2="162"
                  y2="82"
                  stroke="#1C1B18"
                  strokeWidth="1.5"
                  markerEnd={`url(#${markerId})`}
                />
                <line
                  x1="300"
                  y1="82"
                  x2="316"
                  y2="82"
                  stroke="#C24E27"
                  strokeWidth="1.5"
                  markerEnd={`url(#${accentMarkerId})`}
                />
                <line
                  x1="454"
                  y1="82"
                  x2="470"
                  y2="82"
                  stroke="#1C1B18"
                  strokeWidth="1.5"
                  markerEnd={`url(#${markerId})`}
                />

                {/* Adaptive Correction Feedback Loop N4 -> N2 */}
                <path
                  d="M 540 114 V 170 H 232 V 116"
                  fill="none"
                  stroke="#C24E27"
                  strokeWidth="1.4"
                  strokeDasharray="4 2.5"
                  markerEnd={`url(#${accentMarkerId})`}
                />
                <rect
                  x="292"
                  y="160"
                  width="188"
                  height="19"
                  fill="#FAF8F3"
                  stroke="#C24E27"
                  strokeWidth="1"
                />
                <text
                  x="386"
                  y="172.5"
                  textAnchor="middle"
                  fill="#C24E27"
                  fontSize="8"
                  fontWeight="600"
                  fontFamily="var(--font-os-mono), ui-monospace, monospace"
                >
                  ADAPTIVE CORRECTION MEMORY
                </text>

                <text
                  x="310"
                  y="36"
                  textAnchor="middle"
                  fill="#57544B"
                  fontSize="8"
                  fontFamily="var(--font-os-mono), ui-monospace, monospace"
                >
                  ZERO-LATENCY CLIENT BOUNDARY · OFFLINE-FIRST
                </text>

                <DiagramNode
                  clipId={`clip-${project.id}-input`}
                  node={nodeMap.input}
                  x={10}
                  y={50}
                  w={136}
                  h={62}
                  selected={activeNode.id === "input"}
                  hovered={hoveredId === "input"}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                />
                <DiagramNode
                  clipId={`clip-${project.id}-classifier`}
                  node={nodeMap.classifier}
                  x={164}
                  y={50}
                  w={136}
                  h={62}
                  selected={activeNode.id === "classifier"}
                  hovered={hoveredId === "classifier"}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                />
                <DiagramNode
                  clipId={`clip-${project.id}-catalog`}
                  node={nodeMap.catalog}
                  x={318}
                  y={50}
                  w={136}
                  h={62}
                  selected={activeNode.id === "catalog"}
                  hovered={hoveredId === "catalog"}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                />
                <DiagramNode
                  clipId={`clip-${project.id}-storage`}
                  node={nodeMap.storage}
                  x={472}
                  y={50}
                  w={136}
                  h={62}
                  selected={activeNode.id === "storage"}
                  hovered={hoveredId === "storage"}
                  onSelect={handleSelect}
                  onHover={setHoveredId}
                />
              </>
            )}
          </svg>
        </div>

        {/* Compact Node Selector Strip for keyboard/mobile clarity */}
        <div className="px-3 py-1.5 border-t border-[#1C1B18]/15 bg-[#EFECE3]/60 flex flex-wrap items-center gap-1.5">
          {arch.nodes.map((node) => {
            const isSel = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => handleSelect(node.id)}
                style={monoStyle}
                className={`px-2 py-0.5 text-[10px] border transition-colors cursor-pointer ${
                  isSel
                    ? "bg-[#1C1B18] text-[#FAF8F3] border-[#1C1B18]"
                    : "bg-[#FAF8F3] text-[#45423B] border-[#1C1B18]/20 hover:border-[#C24E27]"
                }`}
              >
                <span className={isSel ? "text-[#D97745]" : "text-[#C24E27]"}>
                  {node.code}
                </span>{" "}
                {node.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fixed Bottom Node Inspector Panel */}
      <div className="bg-[#F3F0E7] border border-[#1C1B18]/25 divide-y divide-[#1C1B18]/15">
        <div className="px-3.5 py-2 flex items-center justify-between gap-2 bg-[#EFECE3]">
          <div className="flex items-center gap-2 min-w-0">
            <span
              style={monoStyle}
              className="px-1.5 py-0.5 bg-[#1C1B18] text-[#D97745] text-[10px] font-semibold shrink-0"
            >
              {activeNode.code}
            </span>
            <span className="text-xs font-semibold text-[#1C1B18] truncate">
              {activeNode.label}
            </span>
          </div>
          <span
            style={monoStyle}
            className="text-[10px] text-[#757166] shrink-0"
          >
            {activeNode.sublabel}
          </span>
        </div>

        <dl className="divide-y divide-[#1C1B18]/12 text-[12px]">
          <div className="px-3.5 py-2 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3">
            <dt
              style={monoStyle}
              className="sm:col-span-4 text-[10px] uppercase tracking-wider text-[#757166]"
            >
              {labels.inspectorLabels.role}
            </dt>
            <dd className="sm:col-span-8 text-[#2C2A26] leading-relaxed">
              {activeNode.role}
            </dd>
          </div>
          <div className="px-3.5 py-2 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3">
            <dt
              style={monoStyle}
              className="sm:col-span-4 text-[10px] uppercase tracking-wider text-[#757166]"
            >
              {labels.inspectorLabels.protocol}
            </dt>
            <dd
              style={monoStyle}
              className="sm:col-span-8 text-[11px] text-[#1C1B18] font-medium"
            >
              {activeNode.protocol}
            </dd>
          </div>
          <div className="px-3.5 py-2 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3">
            <dt
              style={monoStyle}
              className="sm:col-span-4 text-[10px] uppercase tracking-wider text-[#757166]"
            >
              {labels.inspectorLabels.guarantee}
            </dt>
            <dd className="sm:col-span-8 text-[#C24E27] font-medium leading-relaxed">
              {activeNode.guarantee}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

/* ============================================================================
   Spec Contract JSON Viewer (#171614 warm charcoal + #D97745 keys)
   ============================================================================ */
export function SpecContractViewer({ specContract, copyLabel, copiedLabel }) {
  const [copiedKey, setCopiedKey] = useState(null);

  if (!specContract) return null;

  const isCopied = copiedKey === specContract.filename;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(specContract.snippet);
      setCopiedKey(specContract.filename);
      setTimeout(() => {
        setCopiedKey((curr) => (curr === specContract.filename ? null : curr));
      }, 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const lines = specContract.snippet.split("\n");

  return (
    <div className="border border-[#1C1B18] bg-[#171614] text-[#ECE8DC]">
      <div
        style={monoStyle}
        className="px-3.5 py-2 border-b border-white/15 bg-[#1F1E1B] flex items-center justify-between gap-2 text-[10.5px]"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="px-1.5 py-0.5 bg-[#D97745] text-[#171614] text-[9.5px] font-semibold">
            {specContract.format}
          </span>
          <span className="text-[#ECE8DC] truncate">{specContract.filename}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-white/20 bg-[#292723] hover:border-[#D97745] text-[10px] transition-colors cursor-pointer shrink-0"
        >
          {isCopied ? (
            <>
              <Check size={11} className="text-[#D97745]" />
              <span className="text-[#D97745]">{copiedLabel}</span>
            </>
          ) : (
            <>
              <Copy size={11} className="text-[#C9C4B8]" />
              <span className="text-[#ECE8DC]">{copyLabel}</span>
            </>
          )}
        </button>
      </div>

      <pre
        style={monoStyle}
        className="p-4 text-[11px] leading-[1.65] overflow-x-auto select-text"
      >
        <code>
          {lines.map((line, idx) => {
            const match = line.match(/^(\s*)("[^"]+")(:)(.*)$/);
            if (match) {
              return (
                <div key={idx} className="flex">
                  <span className="w-7 shrink-0 text-[#66635B] select-none text-right pr-3">
                    {idx + 1}
                  </span>
                  <span className="whitespace-pre">
                    {match[1]}
                    <span className="text-[#D97745]">{match[2]}</span>
                    <span className="text-[#8E897E]">{match[3]}</span>
                    <span className="text-[#ECE8DC]">{match[4]}</span>
                  </span>
                </div>
              );
            }
            return (
              <div key={idx} className="flex">
                <span className="w-7 shrink-0 text-[#66635B] select-none text-right pr-3">
                  {idx + 1}
                </span>
                <span className="whitespace-pre text-[#C9C4B8]">{line}</span>
              </div>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
