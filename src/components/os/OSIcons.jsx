/* Hand-crafted bespoke OS desktop icons (Susan Kare × Swiss Industrial) */

export function SystemEmblem({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <rect x="1.5" y="1.5" width="17" height="17" fill="#1C1B18" />
      <rect x="3.5" y="3.5" width="13" height="13" fill="#FAF8F3" />
      <path
        d="M12.8 6.8H8.4C7.6 6.8 7 7.3 7 8C7 8.8 7.6 9.2 8.6 9.4L11.2 9.9C12.4 10.1 13.1 10.8 13.1 11.9C13.1 13.1 12.1 13.8 10.7 13.8H6.9"
        stroke="#1C1B18"
        strokeWidth="1.7"
        strokeLinecap="square"
      />
      <rect x="12.5" y="12.2" width="2.2" height="2.2" fill="#C24E27" />
    </svg>
  );
}

export function ReadMeIcon({ className = "w-11 h-11" }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      {/* Hard offset paper shadow */}
      <path d="M11 7H29L36 14V40H11V7Z" fill="#1C1B18" fillOpacity="0.16" />
      {/* Document body */}
      <path d="M9 5H27L34 12V38H9V5Z" fill="#FAF8F3" stroke="#1C1B18" strokeWidth="1.5" />
      {/* Dog-ear fold */}
      <path d="M27 5V12H34" fill="#E6E2D6" stroke="#1C1B18" strokeWidth="1.5" strokeLinejoin="miter" />
      {/* Accent header bar */}
      <rect x="13" y="15" width="9" height="3" fill="#C24E27" />
      {/* Ruled text lines */}
      <line x1="13" y1="22" x2="30" y2="22" stroke="#1C1B18" strokeWidth="1.3" />
      <line x1="13" y1="26" x2="28" y2="26" stroke="#1C1B18" strokeWidth="1.3" strokeOpacity="0.65" />
      <line x1="13" y1="30" x2="25" y2="30" stroke="#1C1B18" strokeWidth="1.3" strokeOpacity="0.65" />
      <line x1="13" y1="34" x2="21" y2="34" stroke="#1C1B18" strokeWidth="1.3" strokeOpacity="0.4" />
    </svg>
  );
}

export function SystemsFolderIcon({ className = "w-11 h-11" }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <path d="M6 12H18L21 15H40V38H6V12Z" fill="#1C1B18" fillOpacity="0.16" />
      {/* Back tab */}
      <path d="M4 10H16L19 13H38V36H4V10Z" fill="#E4DFD2" stroke="#1C1B18" strokeWidth="1.5" />
      {/* Front folder leaf */}
      <rect x="4" y="16" width="34" height="20" fill="#F5F2E9" stroke="#1C1B18" strokeWidth="1.5" />
      {/* Label strip */}
      <rect x="8" y="20" width="14" height="5" fill="#1C1B18" />
      <rect x="24" y="20" width="5" height="5" fill="#C24E27" />
      {/* Subtle ridge lines */}
      <line x1="8" y1="31" x2="34" y2="31" stroke="#1C1B18" strokeWidth="1" strokeOpacity="0.28" />
    </svg>
  );
}

export function TerminalBoxIcon({ className = "w-11 h-11" }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="8" width="34" height="30" fill="#1C1B18" fillOpacity="0.16" />
      {/* Outer hardware bezel */}
      <rect x="4" y="6" width="34" height="30" fill="#E8E4D9" stroke="#1C1B18" strokeWidth="1.5" />
      {/* Recessed CRT screen */}
      <rect x="8" y="10" width="26" height="20" fill="#181816" stroke="#1C1B18" strokeWidth="1.2" />
      {/* Prompt chevron */}
      <path d="M12 16L16 19.5L12 23" stroke="#E8E3D5" strokeWidth="1.6" strokeLinecap="square" />
      {/* Copper cursor block */}
      <rect x="19" y="21.5" width="7" height="2.2" fill="#D97745" />
      {/* Tiny power LED */}
      <rect x="30" y="32.2" width="4" height="1.8" fill="#C24E27" />
    </svg>
  );
}

export function ExperienceLedgerIcon({ className = "w-11 h-11" }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <rect x="9" y="7" width="28" height="33" fill="#1C1B18" fillOpacity="0.16" />
      {/* Binder body */}
      <rect x="7" y="5" width="28" height="33" fill="#FAF8F3" stroke="#1C1B18" strokeWidth="1.5" />
      {/* Left spine */}
      <rect x="7" y="5" width="6" height="33" fill="#2A2925" stroke="#1C1B18" strokeWidth="1.5" />
      {/* Index tabs */}
      <rect x="17" y="11" width="14" height="4" fill="#E6E2D6" stroke="#1C1B18" strokeWidth="1" />
      <line x1="17" y1="20" x2="31" y2="20" stroke="#1C1B18" strokeWidth="1.2" />
      <line x1="17" y1="25" x2="29" y2="25" stroke="#1C1B18" strokeWidth="1.2" strokeOpacity="0.65" />
      <line x1="17" y1="30" x2="27" y2="30" stroke="#1C1B18" strokeWidth="1.2" strokeOpacity="0.65" />
      <circle cx="10" cy="13" r="1.1" fill="#FAF8F3" />
      <circle cx="10" cy="22" r="1.1" fill="#C24E27" />
      <circle cx="10" cy="31" r="1.1" fill="#FAF8F3" />
    </svg>
  );
}

export function MailStampIcon({ className = "w-11 h-11" }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="12" width="34" height="24" fill="#1C1B18" fillOpacity="0.16" />
      <rect x="4" y="10" width="34" height="24" fill="#FAF8F3" stroke="#1C1B18" strokeWidth="1.5" />
      {/* Envelope flap */}
      <path d="M4.5 10.5L21 23L37.5 10.5" stroke="#1C1B18" strokeWidth="1.5" strokeLinejoin="miter" />
      {/* Tiny terracotta wax/stamp mark */}
      <rect x="29" y="14" width="5" height="6" fill="#C24E27" stroke="#1C1B18" strokeWidth="1" />
    </svg>
  );
}

export function ResumeSheetIcon({ className = "w-11 h-11" }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      {/* Hard offset archival shadow */}
      <path d="M11 7H29L36 14V40H11V7Z" fill="#1C1B18" fillOpacity="0.16" />
      {/* A4 Sheet body */}
      <path d="M9 5H27L34 12V38H9V5Z" fill="#FAF8F3" stroke="#1C1B18" strokeWidth="1.5" />
      {/* Dog-ear corner */}
      <path d="M27 5V12H34" fill="#E6E2D6" stroke="#1C1B18" strokeWidth="1.5" strokeLinejoin="miter" />
      {/* Swiss terracotta masthead bar */}
      <rect x="13" y="10" width="10" height="3" fill="#C24E27" />
      {/* Header rule */}
      <line x1="13" y1="16" x2="30" y2="16" stroke="#1C1B18" strokeWidth="1.4" />
      {/* Structured CV sections */}
      <rect x="13" y="19.5" width="4" height="4" fill="#EFECE3" stroke="#1C1B18" strokeWidth="1.1" />
      <line x1="20" y1="20.5" x2="30" y2="20.5" stroke="#1C1B18" strokeWidth="1.2" />
      <line x1="20" y1="23.5" x2="27" y2="23.5" stroke="#1C1B18" strokeWidth="1.1" strokeOpacity="0.6" />
      <line x1="13" y1="28" x2="30" y2="28" stroke="#1C1B18" strokeWidth="1.2" strokeOpacity="0.75" />
      <line x1="13" y1="31.5" x2="28" y2="31.5" stroke="#1C1B18" strokeWidth="1.2" strokeOpacity="0.55" />
      <line x1="13" y1="35" x2="22" y2="35" stroke="#C24E27" strokeWidth="1.3" />
    </svg>
  );
}

export function NetOpsMonIcon({ className = "w-11 h-11" }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="10" width="36" height="28" fill="#1C1B18" fillOpacity="0.16" />
      {/* Rack instrument chassis */}
      <rect x="4" y="8" width="36" height="28" fill="#E8E4D9" stroke="#1C1B18" strokeWidth="1.5" />
      {/* Recessed CRT monitor */}
      <rect x="8" y="12" width="20" height="16" fill="#171614" stroke="#1C1B18" strokeWidth="1.2" />
      {/* Orthogonal telemetry trace */}
      <path d="M10 22H14V16H19V23H24V18H26" stroke="#ECE8DC" strokeWidth="1.3" strokeLinejoin="miter" />
      <rect x="24" y="16.5" width="2.4" height="2.4" fill="#D97745" />
      {/* 3-Layer status LEDs (L1, L2, L3) */}
      <rect x="31" y="12" width="5" height="3.2" fill="#1C1B18" />
      <rect x="31" y="18" width="5" height="3.2" fill="#C24E27" />
      <rect x="31" y="24" width="5" height="3.2" fill="#1C1B18" />
      {/* Bottom calibration strip */}
      <line x1="8" y1="32" x2="28" y2="32" stroke="#1C1B18" strokeWidth="1.2" strokeOpacity="0.45" />
      <rect x="31" y="30.5" width="5" height="2.5" fill="#FAF8F3" stroke="#1C1B18" strokeWidth="1" />
    </svg>
  );
}

export function ThesisSpecIcon({ className = "w-11 h-11" }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <rect x="10" y="7" width="28" height="34" fill="#1C1B18" fillOpacity="0.16" />
      {/* Technical monograph sheet */}
      <rect x="8" y="5" width="28" height="34" fill="#FAF8F3" stroke="#1C1B18" strokeWidth="1.5" />
      {/* Square terracotta seal */}
      <rect x="26" y="9" width="6" height="6" fill="#C24E27" />
      {/* Spec contract brace + verification mark */}
      <path d="M14 11H12V21H14" stroke="#1C1B18" strokeWidth="1.4" strokeLinecap="square" />
      <path d="M21 11H23V21H21" stroke="#1C1B18" strokeWidth="1.4" strokeLinecap="square" />
      <path d="M15 16L17 18L20.5 14" stroke="#1C1B18" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter" />
      {/* Ruled specification lines */}
      <line x1="12" y1="26" x2="32" y2="26" stroke="#1C1B18" strokeWidth="1.3" />
      <line x1="12" y1="30" x2="29" y2="30" stroke="#1C1B18" strokeWidth="1.2" strokeOpacity="0.65" />
      <line x1="12" y1="34" x2="24" y2="34" stroke="#1C1B18" strokeWidth="1.2" strokeOpacity="0.45" />
    </svg>
  );
}

export function ControlPanelIcon({ className = "w-11 h-11" }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="8" width="32" height="32" fill="#1C1B18" fillOpacity="0.16" />
      {/* Classic Braun / System 7 CDEV square module */}
      <rect x="6" y="6" width="32" height="32" fill="#EFECE3" stroke="#1C1B18" strokeWidth="1.5" />
      {/* Vertical slider rails */}
      <line x1="15" y1="12" x2="15" y2="32" stroke="#1C1B18" strokeWidth="1.8" />
      <line x1="29" y1="12" x2="29" y2="32" stroke="#1C1B18" strokeWidth="1.8" />
      {/* Rectangular slider knobs */}
      <rect x="11" y="15" width="8" height="4.5" fill="#FAF8F3" stroke="#1C1B18" strokeWidth="1.3" />
      <rect x="25" y="24" width="8" height="4.5" fill="#C24E27" stroke="#1C1B18" strokeWidth="1.3" />
    </svg>
  );
}

export function NetWalkIcon({ className = "w-11 h-11" }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      {/* Hard offset archival shadow */}
      <rect x="8" y="8" width="32" height="32" fill="#1C1B18" fillOpacity="0.16" />
      {/* Patch-panel / routing matrix frame */}
      <rect x="6" y="6" width="32" height="32" fill="#FAF8F3" stroke="#1C1B18" strokeWidth="1.5" />
      {/* Subtle 3x3 drafting grid */}
      <line x1="16.6" y1="6.8" x2="16.6" y2="37.2" stroke="#1C1B18" strokeWidth="0.8" strokeOpacity="0.18" />
      <line x1="27.3" y1="6.8" x2="27.3" y2="37.2" stroke="#1C1B18" strokeWidth="0.8" strokeOpacity="0.18" />
      <line x1="6.8" y1="16.6" x2="37.2" y2="16.6" stroke="#1C1B18" strokeWidth="0.8" strokeOpacity="0.18" />
      <line x1="6.8" y1="27.3" x2="37.2" y2="27.3" stroke="#1C1B18" strokeWidth="0.8" strokeOpacity="0.18" />
      {/* Unlinked trace (bottom-right branch) */}
      <path d="M22 25V32H31" stroke="#1C1B18" strokeWidth="2.2" strokeOpacity="0.45" strokeLinejoin="miter" />
      {/* Active powered spanning-tree traces (Terracotta Signal) */}
      <path d="M12 12H22V22H32V12" stroke="#C24E27" strokeWidth="2.4" strokeLinejoin="miter" />
      <path d="M22 22H12V32" stroke="#C24E27" strokeWidth="2.4" strokeLinejoin="miter" />
      {/* Leaf terminal endpoints */}
      <rect x="9.5" y="9.5" width="5" height="5" fill="#FAF8F3" stroke="#1C1B18" strokeWidth="1.3" />
      <rect x="11" y="11" width="2" height="2" fill="#C24E27" />
      <rect x="29.5" y="9.5" width="5" height="5" fill="#FAF8F3" stroke="#1C1B18" strokeWidth="1.3" />
      <rect x="31" y="11" width="2" height="2" fill="#C24E27" />
      <rect x="9.5" y="29.5" width="5" height="5" fill="#FAF8F3" stroke="#1C1B18" strokeWidth="1.3" />
      <rect x="11" y="31" width="2" height="2" fill="#C24E27" />
      <rect x="29.5" y="29.5" width="5" height="5" fill="#EFECE3" stroke="#1C1B18" strokeWidth="1.2" />
      {/* Central CORE router node */}
      <rect x="18.5" y="18.5" width="7" height="7" fill="#1C1B18" />
      <rect x="20.7" y="20.7" width="2.6" height="2.6" fill="#C24E27" />
    </svg>
  );
}
