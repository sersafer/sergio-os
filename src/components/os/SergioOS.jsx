"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Search,
  Volume2,
  VolumeX,
} from "lucide-react";
import { getPortfolioData } from "@/data/portfolio";
import {
  ControlPanelIcon,
  ExperienceLedgerIcon,
  MailStampIcon,
  NetOpsMonIcon,
  NetWalkIcon,
  ReadMeIcon,
  ResumeSheetIcon,
  SystemEmblem,
  SystemsFolderIcon,
  TerminalBoxIcon,
  ThesisSpecIcon,
} from "@/components/os/OSIcons";
import {
  ContactMailApp,
  ExperienceLedgerApp,
  ReadMeApp,
  SystemsFinderApp,
  TerminalApp,
} from "@/components/os/OSApps";
import {
  AboutSergioOSApp,
  ControlPanelApp,
  NetOpsMonApp,
  ThesisSpecApp,
} from "@/components/os/DeskAccessories";
import { NetWalkGameApp } from "@/components/os/NetWalkGame";
import {
  CVDocumentApp,
  PrintableCVDossier,
  QuickReaderView,
} from "@/components/os/CVDossier";

const serifStyle = {
  fontFamily: "var(--font-os-serif), Georgia, serif",
};

const monoStyle = {
  fontFamily: "var(--font-os-mono), ui-monospace, monospace",
};

const STORAGE_KEY = "sergioos.state.v4";
const LEGACY_STORAGE_KEYS = [
  "sergioos.state.v3",
  "sergioos.state.v2",
  "sergioos.state.v1",
];
const LANG_STORAGE_KEY = "sergioos.lang";
const MIN_WIN_W = 360;
const MIN_WIN_H = 240;
const NOTE_APPROX_H = 275;

function getNoteWidth(vw = 1280) {
  if (vw >= 1360) return 332;
  if (vw >= 1120) return 316;
  return 280;
}

function getNoteArrowGap(vw = 1280) {
  if (vw >= 1360) return 96;
  if (vw >= 1120) return 86;
  return 56;
}

let sharedAudioCtx = null;
const winAnimTimers = new Map();

// Core 6 portfolio apps (Mobile 2x3 Grid & In-App Switcher)
const APP_META = [
  { id: "readme", Icon: ReadMeIcon, da: false },
  { id: "systems", Icon: SystemsFolderIcon, da: false },
  { id: "terminal", Icon: TerminalBoxIcon, da: false },
  { id: "experience", Icon: ExperienceLedgerIcon, da: false },
  { id: "contact", Icon: MailStampIcon, da: false },
  { id: "cv", Icon: ResumeSheetIcon, da: false },
];

// Standalone retro minigame shortcut (Desktop Icon + Apps Menubar + Mobile Utility Bar)
const NETWALK_META = { id: "netwalk", Icon: NetWalkIcon, da: true, menuGroup: "primary" };

// Desktop icon & primary Apps menu items (Core 6 + NetWalk.da)
const DESKTOP_APP_META = [...APP_META, NETWALK_META];

// Desk Accessories & System Utilities (NO desktop icons)
const DESK_ACCESSORIES_META = [
  { id: "netops", Icon: NetOpsMonIcon, da: true, menuGroup: "apps" },
  { id: "thesis", Icon: ThesisSpecIcon, da: false, menuGroup: "apps" },
  { id: "about", Icon: SystemEmblem, da: true, menuGroup: "system" },
  { id: "control", Icon: ControlPanelIcon, da: true, menuGroup: "system" },
];

const ALL_WINDOW_META = [...DESKTOP_APP_META, ...DESK_ACCESSORIES_META];

const WALLPAPERS = [
  {
    id: "putty",
    name: "Warm Putty",
    names: { en: "Warm Putty", es: "Putty Cálido" },
    dark: false,
    style: {
      backgroundColor: "#DDDAD0",
      backgroundImage:
        "radial-gradient(rgba(28, 27, 24, 0.13) 0.75px, transparent 0.75px)",
      backgroundSize: "5px 5px",
    },
  },
  {
    id: "drafting",
    name: "Drafting Grid",
    names: { en: "Drafting Grid", es: "Retícula Técnica" },
    dark: false,
    style: {
      backgroundColor: "#E4E1D8",
      backgroundImage:
        "linear-gradient(to right, rgba(28,27,24,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,27,24,0.065) 1px, transparent 1px)",
      backgroundSize: "24px 24px",
    },
  },
  {
    id: "olive",
    name: "Olive Studio",
    names: { en: "Olive Studio", es: "Estudio Oliva" },
    dark: false,
    style: {
      backgroundColor: "#C8CEC2",
      backgroundImage:
        "radial-gradient(rgba(28, 27, 24, 0.12) 0.75px, transparent 0.75px)",
      backgroundSize: "6px 6px",
    },
  },
  {
    id: "graphite",
    name: "Studio Graphite",
    names: { en: "Studio Graphite", es: "Grafito Estudio" },
    dark: true,
    style: {
      backgroundColor: "#242320",
      backgroundImage:
        "radial-gradient(rgba(250, 248, 243, 0.10) 0.75px, transparent 0.75px)",
      backgroundSize: "6px 6px",
    },
  },
];

function getWallpaperName(wp, lang = "en") {
  return wp?.names?.[lang] || wp?.name || "";
}

function getInitialLayout(vw = 1280, vh = 720) {
  const deskH = Math.max(540, vh - 28);
  const safeBottom = deskH - 72; // clear of bottom dock
  const safeRight = Math.max(420, vw - 128); // clear of right icons column
  const gap = vw >= 1360 ? 28 : vw >= 1120 ? 22 : 16;
  const marginX = vw >= 1360 ? 36 : vw >= 1120 ? 28 : 18;
  const marginY = vw >= 1360 ? 26 : 20;

  const noteW = getNoteWidth(vw);
  const arrowGap = getNoteArrowGap(vw);
  const rightIconsLeft = vw - 20 - 94; // matches right-5 (20px) + w-[94px]
  const noteX = Math.max(marginX, rightIconsLeft - arrowGap - noteW);
  const noteY = vw >= 1360 ? 24 : 20;

  const leftAvailW = noteX - marginX - gap;
  const fitsLeftOfNote = leftAvailW >= 460;
  const readmeMax = vw >= 1360 ? 650 : 640;
  const readmeW = fitsLeftOfNote
    ? Math.min(readmeMax, leftAvailW)
    : Math.min(600, Math.max(MIN_WIN_W, safeRight - marginX));
  const readmeX = marginX;
  const readmeH = Math.min(610, Math.max(400, safeBottom - marginY - 12));

  const termW = Math.min(580, Math.max(360, safeRight - marginX - 180));
  const termH = Math.min(450, Math.max(280, safeBottom - marginY - 40));
  const termX = Math.max(marginX, safeRight - termW);
  const termY = marginY + 12;

  const sysW = Math.min(780, Math.max(MIN_WIN_W, safeRight - 130));
  const sysH = Math.min(535, Math.max(400, safeBottom - 56));
  const expW = Math.min(690, Math.max(MIN_WIN_W, safeRight - 170));
  const expH = Math.min(545, Math.max(400, safeBottom - 64));
  const cvW = Math.min(760, Math.max(MIN_WIN_W, safeRight - 140));
  const cvH = Math.min(565, Math.max(410, safeBottom - 52));
  const thesisW = Math.min(660, Math.max(MIN_WIN_W, safeRight - 180));
  const thesisH = Math.min(525, Math.max(400, safeBottom - 64));
  const contactW = Math.min(505, Math.max(MIN_WIN_W, safeRight - 40));
  const contactH = Math.min(460, Math.max(380, safeBottom - 70));
  const netwalkW = 408;
  const netwalkH = Math.min(556, Math.max(430, safeBottom - 26));

  return {
    windows: {
      readme: {
        open: false,
        minimized: false,
        shaded: false,
        maximized: false,
        x: readmeX,
        y: marginY,
        w: readmeW,
        h: readmeH,
        z: 22,
      },
      terminal: {
        open: false,
        minimized: false,
        shaded: false,
        maximized: false,
        x: termX,
        y: termY,
        w: termW,
        h: termH,
        z: 18,
      },
      systems: {
        open: false,
        minimized: false,
        shaded: false,
        maximized: false,
        x: Math.min(86, Math.max(24, safeRight - sysW)),
        y: 30,
        w: sysW,
        h: sysH,
        z: 12,
      },
      experience: {
        open: false,
        minimized: false,
        shaded: false,
        maximized: false,
        x: Math.min(130, Math.max(28, safeRight - expW)),
        y: 38,
        w: expW,
        h: expH,
        z: 10,
      },
      contact: {
        open: false,
        minimized: false,
        shaded: false,
        maximized: false,
        x: Math.min(210, Math.max(32, safeRight - contactW)),
        y: 52,
        w: contactW,
        h: contactH,
        z: 10,
      },
      cv: {
        open: false,
        minimized: false,
        shaded: false,
        maximized: false,
        x: Math.min(104, Math.max(24, safeRight - cvW)),
        y: 26,
        w: cvW,
        h: cvH,
        z: 11,
      },
      netwalk: {
        open: false,
        minimized: false,
        shaded: false,
        maximized: false,
        x: Math.max(28, Math.min(safeRight - netwalkW - 12, Math.round((safeRight - netwalkW) / 2))),
        y: Math.max(18, Math.round((safeBottom - netwalkH) / 2)),
        w: netwalkW,
        h: netwalkH,
        z: 14,
      },
      netops: {
        open: false,
        minimized: false,
        shaded: false,
        maximized: false,
        x: Math.max(32, Math.min(safeRight - 395, Math.round(vw * 0.56))),
        y: 44,
        w: 388,
        h: 432,
        z: 14,
      },
      thesis: {
        open: false,
        minimized: false,
        shaded: false,
        maximized: false,
        x: Math.min(150, Math.max(28, safeRight - thesisW)),
        y: 38,
        w: thesisW,
        h: thesisH,
        z: 13,
      },
      about: {
        open: false,
        minimized: false,
        shaded: false,
        maximized: false,
        x: Math.max(32, Math.round((vw - 410) / 2)),
        y: Math.max(36, Math.round((deskH - 365) / 2.6)),
        w: 410,
        h: 356,
        z: 16,
      },
      control: {
        open: false,
        minimized: false,
        shaded: false,
        maximized: false,
        x: Math.max(32, Math.round((vw - 446) / 2)),
        y: Math.max(28, Math.round((deskH - 455) / 3)),
        w: 446,
        h: 448,
        z: 15,
      },
    },
    notePos: { x: noteX, y: noteY },
  };
}

function clampWindowsToViewport(winMap, vw, vh) {
  const deskH = Math.max(480, vh - 28);
  const next = {};
  Object.keys(winMap).forEach((k) => {
    const w = winMap[k];
    const safeW = Math.max(MIN_WIN_W, Math.min(w.w, Math.max(MIN_WIN_W, vw - 40)));
    const safeH = Math.max(MIN_WIN_H, Math.min(w.h, Math.max(MIN_WIN_H, deskH - 80)));
    next[k] = {
      ...w,
      w: safeW,
      h: safeH,
      x: Math.max(8, Math.min(w.x, Math.max(8, vw - 220))),
      y: Math.max(6, Math.min(w.y, Math.max(6, deskH - 120))),
    };
  });
  return next;
}

function clampNotePos(pos, vw, vh) {
  const deskH = Math.max(480, vh - 28);
  const noteW = getNoteWidth(vw);
  return {
    x: Math.max(8, Math.min(pos.x, Math.max(8, vw - noteW - 16))),
    y: Math.max(8, Math.min(pos.y, Math.max(8, deskH - NOTE_APPROX_H - 72))),
  };
}

function parseSystemsTabToken(token) {
  if (!token) return null;
  const t = token.toLowerCase();
  if (t === "overview" || t === "info" || t === "01") return "overview";
  if (t === "arch" || t === "architecture" || t === "diagram" || t === "02")
    return "architecture";
  if (t === "spec" || t === "json" || t === "contract" || t === "03") return "spec";
  return null;
}

function parseHashRoute(hash, projects) {
  const raw = (hash || "").replace(/^#/, "").trim().toLowerCase();
  if (!raw) return null;

  const segments = raw.split("/").filter(Boolean);
  const first = segments[0];
  const second = segments[1];
  const third = segments[2];

  if (first === "reader" || first === "dossier-mode") return { reader: true };
  if (first === "readme" || first === "dossier") return { app: "readme" };
  if (first === "terminal" || first === "shell") return { app: "terminal" };
  if (first === "experience" || first === "ledger") return { app: "experience" };
  if (first === "contact" || first === "mail") return { app: "contact" };
  if (first === "cv" || first === "resume") return { app: "cv" };
  if (first === "netwalk" || first === "stp" || first === "game")
    return { app: "netwalk" };
  if (first === "netops") return { app: "netops" };
  if (first === "thesis" || first === "sdd") return { app: "thesis" };
  if (first === "about") return { app: "about" };
  if (first === "control" || first === "prefs") return { app: "control" };

  if (first === "systems" || first === "projects") {
    let projectId = null;
    if (second) {
      const clean = second.replace(/^sys-/, "");
      if (clean === "01" || clean === "1") projectId = projects[0]?.id;
      else if (clean === "02" || clean === "2") projectId = projects[1]?.id;
      else if (clean === "03" || clean === "3") projectId = projects[2]?.id;
      else if (clean === "04" || clean === "4") projectId = projects[3]?.id;
      else {
        const found = projects.find(
          (p) => p.id.toLowerCase() === clean || p.code.toLowerCase() === second
        );
        if (found) projectId = found.id;
      }
    }
    const tab = parseSystemsTabToken(third);
    return { app: "systems", projectId, tab };
  }
  return null;
}

function subscribeMobileMedia(callback) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(max-width: 767px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getMobileSnapshot() {
  if (typeof window === "undefined") return null;
  return window.matchMedia("(max-width: 767px)").matches;
}

function getMobileServerSnapshot() {
  return null;
}

export default function SergioOS({ initialData }) {
  const defaultLayout = useMemo(() => getInitialLayout(1280, 720), []);

  const [lang, setLang] = useState("en");
  const [windows, setWindows] = useState(() => defaultLayout.windows);
  const [notePos, setNotePos] = useState(() => defaultLayout.notePos);
  const [focusedId, setFocusedId] = useState(null);
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(
    () => (initialData || getPortfolioData("en")).projects[0].id
  );
  const [selectedSystemsTab, setSelectedSystemsTab] = useState("overview");
  const [readerMode, setReaderMode] = useState(false);
  const [mobileApp, setMobileApp] = useState(null);
  const isMobileViewport = useSyncExternalStore(
    subscribeMobileMedia,
    getMobileSnapshot,
    getMobileServerSnapshot
  );

  const [openMenu, setOpenMenu] = useState(null);
  const [quickLaunchOpen, setQuickLaunchOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState("");
  const [quickSelectedIdx, setQuickSelectedIdx] = useState(0);

  const [wallpaperIdx, setWallpaperIdx] = useState(0);
  const [showNote, setShowNote] = useState(true);
  const [noteCollapsed, setNoteCollapsed] = useState(false);
  const [noteDragged, setNoteDragged] = useState(false);
  const [noteZ, setNoteZ] = useState(24);
  const [sfx, setSfx] = useState(true);
  const [clock, setClock] = useState("Madrid");
  const [copied, setCopied] = useState(false);
  const [winAnim, setWinAnim] = useState({});

  const hydratedRef = useRef(false);
  const quickInputRef = useRef(null);
  const desktopRef = useRef(null);
  const noteRef = useRef(null);

  const localeData = useMemo(() => {
    if (lang === "en" && initialData) return initialData;
    return getPortfolioData(lang);
  }, [lang, initialData]);

  const { profile, projects, ui } = localeData;
  const wallpaper = WALLPAPERS[wallpaperIdx] || WALLPAPERS[0];
  const wallpaperName = getWallpaperName(wallpaper, lang);

  const apps = useMemo(
    () =>
      APP_META.map((meta) => ({
        ...meta,
        label: ui.apps[meta.id].label,
        short: ui.apps[meta.id].short,
        title: ui.apps[meta.id].title,
        subtitle: ui.apps[meta.id].subtitle,
      })),
    [ui]
  );

  const desktopApps = useMemo(
    () =>
      DESKTOP_APP_META.map((meta) => ({
        ...meta,
        label: ui.apps[meta.id].label,
        short: ui.apps[meta.id].short,
        title: ui.apps[meta.id].title,
        subtitle: ui.apps[meta.id].subtitle,
      })),
    [ui]
  );

  const deskAccessories = useMemo(
    () =>
      DESK_ACCESSORIES_META.map((meta) => ({
        ...meta,
        label: ui.apps[meta.id].label,
        short: ui.apps[meta.id].short,
        title: ui.apps[meta.id].title,
        subtitle: ui.apps[meta.id].subtitle,
      })),
    [ui]
  );

  const allWindows = useMemo(
    () => [...desktopApps, ...deskAccessories],
    [desktopApps, deskAccessories]
  );

  const openTaskbarWindows = useMemo(
    () => allWindows.filter((a) => windows[a.id]?.open),
    [allWindows, windows]
  );

  // Audio feedback helper
  const playClick = useCallback(
    (freq = 780, force = false) => {
      if (!sfx && !force) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
        const ctx = sharedAudioCtx;
        if (ctx.state === "suspended") ctx.resume();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.015);
        gain.gain.setValueAtTime(0.045, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.015);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.016);
      } catch {
        // Ignore autoplay restrictions
      }
    },
    [sfx]
  );

  // URL hash helper without breaking static export
  const replaceUrlHash = useCallback((nextHash) => {
    if (typeof window === "undefined") return;
    try {
      const url = new URL(window.location.href);
      const cleanHash = nextHash ? (nextHash.startsWith("#") ? nextHash : `#${nextHash}`) : "";
      window.history.replaceState(null, "", `${url.pathname}${url.search}${cleanHash}`);
    } catch {
      // Ignore history API errors
    }
  }, []);

  // Quick Reader Mode toggle (#reader)
  const applyReaderMode = useCallback(
    (nextReader, silent = false) => {
      if (!silent) playClick(nextReader ? 840 : 680);
      setReaderMode(nextReader);
      setOpenMenu(null);
      if (nextReader) {
        replaceUrlHash("#reader");
      } else if (
        typeof window !== "undefined" &&
        window.location.hash.toLowerCase() === "#reader"
      ) {
        replaceUrlHash("");
      }
    },
    [playClick, replaceUrlHash]
  );

  // Language switcher persisted in localStorage + URL query (?lang=es)
  const applyLanguage = useCallback(
    (nextLang, silent = false) => {
      const normalized = nextLang === "es" ? "es" : "en";
      if (!silent) playClick(800);
      setLang(normalized);
      if (typeof document !== "undefined") {
        document.documentElement.lang = normalized;
      }
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(LANG_STORAGE_KEY, normalized);
        } catch {
          // Ignore storage quota errors
        }
        try {
          const url = new URL(window.location.href);
          if (normalized === "es") {
            url.searchParams.set("lang", "es");
          } else {
            url.searchParams.delete("lang");
          }
          window.history.replaceState(
            null,
            "",
            `${url.pathname}${url.search}${url.hash}`
          );
        } catch {
          // Ignore history API errors
        }
      }
    },
    [playClick]
  );

  const findNextVisibleFocus = useCallback((winMap, excludeId) => {
    let bestId = null;
    let bestZ = -1;
    Object.keys(winMap).forEach((k) => {
      if (k === excludeId) return;
      const w = winMap[k];
      if (w.open && !w.minimized && w.z > bestZ) {
        bestZ = w.z;
        bestId = k;
      }
    });
    return bestId;
  }, []);

  const clearWinAnim = useCallback((id) => {
    const existing = winAnimTimers.get(id);
    if (existing) {
      clearTimeout(existing);
      winAnimTimers.delete(id);
    }
    setWinAnim((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const clearAllWinAnims = useCallback(() => {
    winAnimTimers.forEach((t) => clearTimeout(t));
    winAnimTimers.clear();
    setWinAnim({});
  }, []);

  useEffect(() => {
    return () => {
      winAnimTimers.forEach((t) => clearTimeout(t));
      winAnimTimers.clear();
    };
  }, []);

  const prefersReducedMotion = useCallback(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const focusWindow = useCallback(
    (id, silent = false) => {
      if (!silent) playClick(760);
      clearWinAnim(id);
      setWindows((prev) => {
        if (!prev[id]) return prev;
        const nextZ =
          Math.max(30, noteZ, ...Object.values(prev).map((w) => w.z)) + 1;
        return {
          ...prev,
          [id]: {
            ...prev[id],
            open: true,
            minimized: false,
            shaded: false,
            z: nextZ,
          },
        };
      });
      setFocusedId(id);
      setHasStarted(true);
      if (DESKTOP_APP_META.some((a) => a.id === id)) {
        setSelectedIcon(id);
      }
    },
    [playClick, noteZ, clearWinAnim]
  );

  const raiseNoteZ = useCallback(() => {
    setNoteZ((curr) => {
      const maxWinZ = Math.max(24, ...Object.values(windows).map((w) => w.z));
      return Math.max(curr, maxWinZ) + 1;
    });
  }, [windows]);

  const openTargetApp = useCallback(
    (target, silent = false) => {
      if (readerMode) {
        setReaderMode(false);
        if (
          typeof window !== "undefined" &&
          window.location.hash.toLowerCase() === "#reader"
        ) {
          replaceUrlHash("");
        }
      }
      if (typeof window !== "undefined" && window.innerWidth < 768) {
        if (!silent) playClick(760);
        setHasStarted(true);
        setMobileApp(target);
      } else {
        focusWindow(target, silent);
      }
    },
    [focusWindow, playClick, readerMode, replaceUrlHash]
  );

  const openProjectTarget = useCallback(
    (projectId, tab = "overview", updateHash = true) => {
      const normalizedTab = tab || "overview";
      setSelectedProjectId(projectId);
      setSelectedSystemsTab(normalizedTab);
      openTargetApp("systems");
      if (updateHash && typeof window !== "undefined") {
        const proj = projects.find((p) => p.id === projectId);
        if (proj) {
          const num = proj.code.replace("SYS-", "").toLowerCase();
          const tabSlug =
            normalizedTab === "architecture"
              ? "/arch"
              : normalizedTab === "spec"
              ? "/spec"
              : "";
          replaceUrlHash(`#systems/${num}${tabSlug}`);
        }
      }
    },
    [openTargetApp, projects, replaceUrlHash]
  );

  const minimizeWindow = useCallback(
    (id) => {
      const win = windows[id];
      if (!win || !win.open || win.minimized) return;
      playClick(540);
      clearWinAnim(id);

      const commitMinimize = () => {
        setWindows((prev) => {
          if (!prev[id]) return prev;
          return {
            ...prev,
            [id]: {
              ...prev[id],
              minimized: true,
              maximized: false,
              shaded: false,
            },
          };
        });
      };

      setFocusedId((curr) =>
        curr === id ? findNextVisibleFocus(windows, id) : curr
      );

      if (prefersReducedMotion()) {
        commitMinimize();
        return;
      }

      setWinAnim((prev) => ({ ...prev, [id]: "minimizing" }));
      winAnimTimers.set(
        id,
        setTimeout(() => {
          winAnimTimers.delete(id);
          commitMinimize();
          setWinAnim((prev) => {
            if (!prev[id]) return prev;
            const next = { ...prev };
            delete next[id];
            return next;
          });
        }, 140)
      );
    },
    [windows, playClick, clearWinAnim, findNextVisibleFocus, prefersReducedMotion]
  );

  const handleDockClick = useCallback(
    (id) => {
      const win = windows[id];
      if (!win) return;
      const isExiting = winAnim[id] === "minimizing" || winAnim[id] === "closing";
      if (win.open && !win.minimized && focusedId === id && !isExiting) {
        minimizeWindow(id);
      } else {
        focusWindow(id);
      }
    },
    [windows, winAnim, focusedId, minimizeWindow, focusWindow]
  );

  const closeWindow = useCallback(
    (id) => {
      const win = windows[id];
      if (!win) return;
      playClick(520);
      clearWinAnim(id);

      const commitClose = () => {
        setWindows((prev) => {
          if (!prev[id]) return prev;
          return {
            ...prev,
            [id]: {
              ...prev[id],
              open: false,
              minimized: false,
              maximized: false,
              shaded: false,
            },
          };
        });
      };

      setFocusedId((curr) =>
        curr === id ? findNextVisibleFocus(windows, id) : curr
      );

      if (!win.open || win.minimized || prefersReducedMotion()) {
        commitClose();
        return;
      }

      setWinAnim((prev) => ({ ...prev, [id]: "closing" }));
      winAnimTimers.set(
        id,
        setTimeout(() => {
          winAnimTimers.delete(id);
          commitClose();
          setWinAnim((prev) => {
            if (!prev[id]) return prev;
            const next = { ...prev };
            delete next[id];
            return next;
          });
        }, 120)
      );
    },
    [windows, playClick, clearWinAnim, findNextVisibleFocus, prefersReducedMotion]
  );

  const toggleShade = useCallback(
    (id) => {
      if (!windows[id]) return false;
      playClick(720);
      const nextShaded = !windows[id].shaded;
      setWindows((prev) => {
        const nextZ = Math.max(30, ...Object.values(prev).map((w) => w.z)) + 1;
        return {
          ...prev,
          [id]: {
            ...prev[id],
            open: true,
            minimized: false,
            maximized: false,
            shaded: nextShaded,
            z: nextZ,
          },
        };
      });
      setFocusedId(id);
      return nextShaded;
    },
    [windows, playClick]
  );

  const toggleMaximize = useCallback(
    (id) => {
      if (!windows[id]) return;
      playClick(840);
      const nextMaximized = !windows[id].maximized;
      setWindows((prev) => {
        const nextZ = Math.max(30, ...Object.values(prev).map((w) => w.z)) + 1;
        return {
          ...prev,
          [id]: {
            ...prev[id],
            open: true,
            maximized: nextMaximized,
            shaded: false,
            minimized: false,
            z: nextZ,
          },
        };
      });
      setFocusedId(id);
    },
    [windows, playClick]
  );

  const tileWindows = useCallback(() => {
    playClick(700);
    const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
    const vh = typeof window !== "undefined" ? window.innerHeight : 720;
    const deskH = Math.max(480, vh - 28);
    const safeBottom = deskH - 72;
    const safeRight = Math.max(420, vw - 128);

    setWindows((prev) => {
      const openIds = ALL_WINDOW_META.map((a) => a.id).filter(
        (id) => prev[id]?.open && !prev[id].minimized
      );
      if (!openIds.length) return prev;
      const cols = openIds.length === 1 ? 1 : 2;
      const rows = Math.ceil(openIds.length / cols);
      const padX = 20;
      const padY = 16;
      const cellW = Math.max(
        MIN_WIN_W,
        Math.floor((safeRight - padX * (cols + 1)) / cols)
      );
      const cellH = Math.max(
        MIN_WIN_H,
        Math.floor((safeBottom - padY * (rows + 1)) / rows)
      );

      const next = { ...prev };
      openIds.forEach((id, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        next[id] = {
          ...next[id],
          maximized: false,
          shaded: false,
          x: padX + col * (cellW + padX),
          y: padY + row * (cellH + padY),
          w: cellW,
          h: cellH,
        };
      });
      return next;
    });
    setOpenMenu(null);
  }, [playClick]);

  const closeAllWindows = useCallback(() => {
    playClick(460);
    clearAllWinAnims();
    setWindows((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        next[k] = {
          ...next[k],
          open: false,
          minimized: false,
          maximized: false,
          shaded: false,
        };
      });
      return next;
    });
    setFocusedId(null);
    setOpenMenu(null);
  }, [playClick, clearAllWinAnims]);

  const resetDesktop = useCallback(() => {
    playClick(740);
    clearAllWinAnims();
    const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
    const vh = typeof window !== "undefined" ? window.innerHeight : 720;
    const fresh = getInitialLayout(vw, vh);
    setWindows(fresh.windows);
    setNotePos(fresh.notePos);
    setFocusedId(null);
    setSelectedIcon(null);
    setHasStarted(false);
    setShowNote(true);
    setNoteCollapsed(false);
    setNoteDragged(false);
    setNoteZ(24);
    setReaderMode(false);
    setOpenMenu(null);
    setMobileApp(null);
    replaceUrlHash("");
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, [playClick, clearAllWinAnims, replaceUrlHash]);

  const cycleWallpaper = useCallback(() => {
    playClick(860);
    const nextIdx = (wallpaperIdx + 1) % WALLPAPERS.length;
    setWallpaperIdx(nextIdx);
    return getWallpaperName(WALLPAPERS[nextIdx], lang);
  }, [playClick, wallpaperIdx, lang]);

  const setWallpaperById = useCallback(
    (id) => {
      const q = id.toLowerCase();
      const idx = WALLPAPERS.findIndex(
        (w) =>
          w.id === q ||
          w.name.toLowerCase().includes(q) ||
          (w.names?.es && w.names.es.toLowerCase().includes(q))
      );
      if (idx < 0) return null;
      playClick(860);
      setWallpaperIdx(idx);
      return getWallpaperName(WALLPAPERS[idx], lang);
    },
    [playClick, lang]
  );

  const handleSetSfx = useCallback(
    (enabled) => {
      setSfx(enabled);
      if (enabled) playClick(880, true);
    },
    [playClick]
  );

  const handlePrintCv = useCallback(() => {
    playClick(800);
    setOpenMenu(null);
    if (typeof window !== "undefined") {
      window.print();
    }
  }, [playClick]);

  const handleCopyEmail = useCallback(async () => {
    playClick(820);
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.assign(
        `mailto:${profile.email}?subject=${encodeURIComponent(profile.mailSubject)}`
      );
    }
  }, [playClick, profile.email, profile.mailSubject]);

  // Hydrate client state: viewport geometry, ?lang / localStorage, and hash deep-link
  useEffect(() => {
    if (typeof window === "undefined") return;
    let cancelled = false;
    const enProjects = getPortfolioData("en").projects;

    queueMicrotask(() => {
      if (cancelled) return;

      // 1. Language priority: ?lang=es|en > localStorage > en
      let resolvedLang = "en";
      try {
        const params = new URLSearchParams(window.location.search);
        const paramLang = params.get("lang");
        if (paramLang === "es" || paramLang === "en") {
          resolvedLang = paramLang;
        } else {
          const storedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
          if (storedLang === "es" || storedLang === "en") {
            resolvedLang = storedLang;
          }
        }
      } catch {
        // Ignore
      }
      if (resolvedLang !== "en") {
        setLang(resolvedLang);
        document.documentElement.lang = resolvedLang;
      }

      // 2. Restore saved preferences & layout, or adapt fresh layout to real viewport
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      let baseLayout = getInitialLayout(vw, vh);

      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (
            typeof parsed.wallpaperIdx === "number" &&
            WALLPAPERS[parsed.wallpaperIdx]
          ) {
            setWallpaperIdx(parsed.wallpaperIdx);
          }
          if (typeof parsed.sfx === "boolean") setSfx(parsed.sfx);
          if (typeof parsed.showNote === "boolean") setShowNote(parsed.showNote);
          if (typeof parsed.noteCollapsed === "boolean") {
            setNoteCollapsed(parsed.noteCollapsed);
          }
          if (
            parsed.noteDragged === true &&
            parsed.notePos &&
            typeof parsed.notePos.x === "number"
          ) {
            setNoteDragged(true);
            baseLayout = {
              ...baseLayout,
              notePos: clampNotePos(parsed.notePos, vw, vh),
            };
          }
          if (typeof parsed.hasStarted === "boolean") {
            setHasStarted(parsed.hasStarted);
          }
          if (parsed.windows && parsed.windows.readme) {
            const merged = {};
            ALL_WINDOW_META.forEach(({ id }) => {
              merged[id] = {
                ...baseLayout.windows[id],
                ...(parsed.windows[id] || {}),
              };
            });
            const clamped = clampWindowsToViewport(merged, vw, vh);
            baseLayout = {
              ...baseLayout,
              windows: clamped,
            };
            const topId = findNextVisibleFocus(clamped, null);
            if (topId) {
              setFocusedId(topId);
              setHasStarted(true);
              if (DESKTOP_APP_META.some((a) => a.id === topId)) {
                setSelectedIcon(topId);
              }
            }
          }
        } else {
          // Carry over non-layout user preferences (surface/audio) from v2/v1 if present
          for (const legacyKey of LEGACY_STORAGE_KEYS) {
            const legacyRaw = window.localStorage.getItem(legacyKey);
            if (legacyRaw) {
              const legacy = JSON.parse(legacyRaw);
              if (
                typeof legacy.wallpaperIdx === "number" &&
                WALLPAPERS[legacy.wallpaperIdx]
              ) {
                setWallpaperIdx(legacy.wallpaperIdx);
              }
              if (typeof legacy.sfx === "boolean") setSfx(legacy.sfx);
              break;
            }
          }
        }
      } catch {
        // Ignore corrupt storage
      }

      // 3. Apply URL hash route on top if present
      const route = parseHashRoute(window.location.hash, enProjects);
      if (route) {
        setHasStarted(true);
        if (route.reader) {
          setReaderMode(true);
        } else if (route.app && baseLayout.windows[route.app]) {
          if (route.projectId) setSelectedProjectId(route.projectId);
          if (route.tab) setSelectedSystemsTab(route.tab);
          if (vw < 768) {
            setMobileApp(route.app);
          } else {
            baseLayout.windows[route.app] = {
              ...baseLayout.windows[route.app],
              open: true,
              minimized: false,
              z: 35,
            };
            setFocusedId(route.app);
            if (DESKTOP_APP_META.some((a) => a.id === route.app)) {
              setSelectedIcon(route.app);
            }
          }
        }
      }

      setWindows(baseLayout.windows);
      setNotePos(baseLayout.notePos);
      hydratedRef.current = true;
    });

    const onHashChange = () => {
      const nextRoute = parseHashRoute(window.location.hash, enProjects);
      if (!nextRoute) {
        setReaderMode(false);
        return;
      }
      if (nextRoute.reader) {
        setReaderMode(true);
        return;
      }
      setReaderMode(false);
      if (nextRoute.projectId) setSelectedProjectId(nextRoute.projectId);
      if (nextRoute.tab) setSelectedSystemsTab(nextRoute.tab);
      if (window.innerWidth < 768) {
        setMobileApp(nextRoute.app);
      } else {
        setWindows((prev) => {
          if (!prev[nextRoute.app]) return prev;
          const nextZ = Math.max(30, ...Object.values(prev).map((w) => w.z)) + 1;
          return {
            ...prev,
            [nextRoute.app]: {
              ...prev[nextRoute.app],
              open: true,
              minimized: false,
              z: nextZ,
            },
          };
        });
        setFocusedId(nextRoute.app);
        if (DESKTOP_APP_META.some((a) => a.id === nextRoute.app)) {
          setSelectedIcon(nextRoute.app);
        }
      }
    };

    window.addEventListener("hashchange", onHashChange);
    return () => {
      cancelled = true;
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [findNextVisibleFocus]);

  // Persist workspace preferences & layout to localStorage
  useEffect(() => {
    if (!hydratedRef.current || typeof window === "undefined") return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          wallpaperIdx,
          sfx,
          showNote,
          noteCollapsed,
          noteDragged,
          hasStarted,
          notePos,
          windows,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [
    wallpaperIdx,
    sfx,
    showNote,
    noteCollapsed,
    noteDragged,
    hasStarted,
    notePos,
    windows,
  ]);

  // Keep windows and NOTE.TXT cleanly within bounds on viewport resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 768) return;
      setWindows((prev) =>
        clampWindowsToViewport(prev, window.innerWidth, window.innerHeight)
      );
      setNotePos((prev) =>
        clampNotePos(prev, window.innerWidth, window.innerHeight)
      );
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Madrid live clock
  useEffect(() => {
    const tick = () => {
      try {
        const str = new Intl.DateTimeFormat(lang === "es" ? "es-ES" : "en-GB", {
          timeZone: "Europe/Madrid",
          weekday: "short",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date());
        setClock(str);
      } catch {
        setClock("Madrid CET");
      }
    };
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, [lang]);

  // Close menubar dropdown on outside click
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e) => {
      if (!e.target.closest("[data-os-menu]")) setOpenMenu(null);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [openMenu]);

  // Global keyboard shortcuts: Cmd/Ctrl+K, Shift+R, and Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        playClick(800);
        setOpenMenu(null);
        const nextOpen = !quickLaunchOpen;
        setQuickLaunchOpen(nextOpen);
        if (nextOpen) {
          setQuickQuery("");
          setQuickSelectedIdx(0);
        }
        return;
      }

      const tag = document.activeElement?.tagName;
      const inField = tag === "INPUT" || tag === "TEXTAREA";

      if (
        !inField &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        e.shiftKey &&
        e.key.toLowerCase() === "r"
      ) {
        e.preventDefault();
        applyReaderMode(!readerMode);
        return;
      }

      if (e.key === "Escape") {
        if (openMenu) {
          e.preventDefault();
          setOpenMenu(null);
          return;
        }
        if (quickLaunchOpen) {
          e.preventDefault();
          setQuickLaunchOpen(false);
          return;
        }
        if (readerMode) {
          e.preventDefault();
          applyReaderMode(false);
          return;
        }
        if (inField) {
          document.activeElement.blur();
          return;
        }
        if (typeof window !== "undefined" && window.innerWidth >= 768 && focusedId) {
          const activeWin = windows[focusedId];
          if (activeWin?.open && !activeWin.minimized) {
            e.preventDefault();
            closeWindow(focusedId);
          }
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    openMenu,
    quickLaunchOpen,
    readerMode,
    focusedId,
    windows,
    closeWindow,
    playClick,
    applyReaderMode,
  ]);

  // Focus Quick Launch search input when opened
  useEffect(() => {
    if (quickLaunchOpen) {
      requestAnimationFrame(() => quickInputRef.current?.focus());
    }
  }, [quickLaunchOpen]);

  // Quick Launch items (pure data descriptors so no refs are captured in render)
  const quickLaunchItems = useMemo(() => {
    const g = ui.quickLaunch.groups;
    const list = [
      ...desktopApps.map((app) => ({
        id: `app-${app.id}`,
        group: g.apps,
        label: app.label,
        meta: app.subtitle,
        keywords: `${app.id} ${app.label} ${app.title}${
          app.id === "netwalk"
            ? " game minigame retro puzzle routing spanning tree stp juego"
            : ""
        }`,
        action: "app",
        value: app.id,
      })),
      ...deskAccessories.map((da) => ({
        id: `da-${da.id}`,
        group: g.accessories,
        label: da.label,
        meta: da.subtitle,
        keywords: `${da.id} ${da.label} ${da.title} desk accessory sdd topology`,
        action: "app",
        value: da.id,
      })),
      ...projects.map((p) => ({
        id: `sys-${p.id}`,
        group: g.systems,
        label: `${p.code} — ${p.name}`,
        meta: `${p.figure} · ${p.filename}`,
        keywords: `${p.code} ${p.figure} ${p.name} ${p.filename} ${p.tags.join(" ")}`,
        action: "project",
        value: p.id,
      })),
      {
        id: "act-reader",
        group: g.actions,
        label: readerMode ? ui.menu.returnDesktop : ui.menu.quickReader,
        meta: "#reader",
        keywords: "reader dossier quick mode recruiter lectura",
        action: "reader",
        value: !readerMode,
      },
      {
        id: "act-print-cv",
        group: g.actions,
        label: ui.menu.printCv,
        meta: "A4 PDF",
        keywords: "print cv pdf resume a4 imprimir",
        action: "printCv",
        value: null,
      },
      {
        id: "act-tile",
        group: g.actions,
        label: ui.menu.tileWindows,
        meta: "tile",
        keywords: "tile layout windows mosaico",
        action: "tile",
        value: null,
      },
      {
        id: "act-reset",
        group: g.actions,
        label: ui.menu.resetLayout,
        meta: "reset",
        keywords: "reset desktop layout restablecer",
        action: "reset",
        value: null,
      },
      {
        id: "act-lang",
        group: g.actions,
        label:
          lang === "en"
            ? "Switch Language → Español (ES)"
            : "Cambiar Idioma → English (EN)",
        meta: lang === "en" ? "ES" : "EN",
        keywords: "language idioma english spanish en es",
        action: "lang",
        value: lang === "en" ? "es" : "en",
      },
      {
        id: "act-email",
        group: g.actions,
        label: ui.menu.copyEmail,
        meta: profile.email,
        keywords: "email copy contact correo",
        action: "email",
        value: null,
      },
      ...WALLPAPERS.map((wp, idx) => {
        const wpLabel = getWallpaperName(wp, lang);
        return {
          id: `wp-${wp.id}`,
          group: g.surfaces,
          label: wpLabel,
          meta: `theme ${wp.id}`,
          keywords: `surface wallpaper theme ${wp.id} ${wp.names?.en || wp.name} ${wp.names?.es || ""}`,
          action: "wallpaper",
          value: idx,
        };
      }),
    ];

    const q = quickQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [ui, desktopApps, deskAccessories, projects, readerMode, lang, profile.email, quickQuery]);

  const executeQuickLaunchItem = (item) => {
    if (!item) return;
    if (item.action === "app") openTargetApp(item.value);
    else if (item.action === "project") openProjectTarget(item.value, "overview");
    else if (item.action === "reader") applyReaderMode(item.value);
    else if (item.action === "printCv") handlePrintCv();
    else if (item.action === "tile") tileWindows();
    else if (item.action === "reset") resetDesktop();
    else if (item.action === "lang") applyLanguage(item.value);
    else if (item.action === "email") handleCopyEmail();
    else if (item.action === "wallpaper") {
      playClick(820);
      setWallpaperIdx(item.value);
    }
    setQuickLaunchOpen(false);
  };

  // Pointer drag for windows
  const startDragWindow = (id, e) => {
    if (e.target.closest("button")) return;
    if (windows[id].maximized) return;
    focusWindow(id);

    const startX = e.clientX;
    const startY = e.clientY;
    const orig = windows[id];

    const onMove = (ev) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      const deskH = Math.max(480, window.innerHeight - 28);
      setWindows((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          x: Math.max(8, Math.min(window.innerWidth - 200, orig.x + dx)),
          y: Math.max(6, Math.min(deskH - 44, orig.y + dy)),
        },
      }));
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  // Pointer resize for windows (classic System 7 Size Box)
  const startResizeWindow = (id, e) => {
    e.stopPropagation();
    e.preventDefault();
    if (windows[id].maximized || windows[id].shaded) return;
    focusWindow(id);

    const startX = e.clientX;
    const startY = e.clientY;
    const orig = windows[id];

    const onMove = (ev) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      const deskH = Math.max(480, window.innerHeight - 28);
      const maxW = Math.max(MIN_WIN_W, window.innerWidth - orig.x - 16);
      const maxH = Math.max(MIN_WIN_H, deskH - orig.y - 68);
      setWindows((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          w: Math.max(MIN_WIN_W, Math.min(maxW, orig.w + dx)),
          h: Math.max(MIN_WIN_H, Math.min(maxH, orig.h + dy)),
        },
      }));
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  // Pointer drag for sticky NOTE.TXT
  const startDragNote = (e) => {
    if (e.target.closest("button")) return;
    playClick(700);
    raiseNoteZ();
    const startX = e.clientX;
    const startY = e.clientY;
    let orig = notePos;
    if (!noteDragged && noteRef.current && desktopRef.current) {
      const nRect = noteRef.current.getBoundingClientRect();
      const dRect = desktopRef.current.getBoundingClientRect();
      orig = {
        x: Math.round(nRect.left - dRect.left),
        y: Math.round(nRect.top - dRect.top),
      };
    }

    const onMove = (ev) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) setNoteDragged(true);
      setNotePos(
        clampNotePos(
          { x: orig.x + dx, y: orig.y + dy },
          window.innerWidth,
          window.innerHeight
        )
      );
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const getWindowSummary = useCallback(() => {
    return ALL_WINDOW_META.map(({ id }) => {
      const w = windows[id];
      let state = "CLOSED";
      if (w?.open) {
        if (w.minimized) state = "MINIMIZED";
        else if (w.shaded) state = "SHADED";
        else if (focusedId === id) state = "ACTIVE";
        else state = "OPEN";
      }
      return {
        id,
        state,
        x: Math.round(w?.x || 0),
        y: Math.round(w?.y || 0),
        w: Math.round(w?.w || 0),
        h: Math.round(w?.h || 0),
      };
    });
  }, [windows, focusedId]);

  const syncProjectHash = useCallback(
    (projectId, tab) => {
      const proj = projects.find((p) => p.id === projectId);
      if (!proj) return;
      const num = proj.code.replace("SYS-", "").toLowerCase();
      const tabSlug =
        tab === "architecture" ? "/arch" : tab === "spec" ? "/spec" : "";
      replaceUrlHash(`#systems/${num}${tabSlug}`);
    },
    [projects, replaceUrlHash]
  );

  const renderApp = (id, context = "desktop") => {
    if (id === "readme") {
      // Strictly one <h1> per active view:
      // - In Quick Reader Mode, QuickReaderView owns <h1>
      // - Otherwise desktop ReadMeApp owns <h1> on desktop/SSR; mobile ReadMeApp owns <h1> when open
      const headingAs = readerMode
        ? "h2"
        : context === "mobile"
        ? "h1"
        : isMobileViewport === true
        ? "h2"
        : "h1";
      return (
        <ReadMeApp
          data={localeData}
          headingAs={headingAs}
          onOpenApp={openTargetApp}
          onCopyEmail={handleCopyEmail}
          copied={copied}
        />
      );
    }
    if (id === "systems") {
      return (
        <SystemsFinderApp
          data={localeData}
          selectedProjectId={selectedProjectId}
          selectedTab={selectedSystemsTab}
          onSelectProject={(projectId) => {
            setSelectedProjectId(projectId);
            syncProjectHash(projectId, selectedSystemsTab);
          }}
          onSelectTab={(tab) => {
            setSelectedSystemsTab(tab);
            syncProjectHash(selectedProjectId, tab);
          }}
        />
      );
    }
    if (id === "terminal") {
      return (
        <TerminalApp
          data={localeData}
          lang={lang}
          wallpaperName={wallpaperName}
          onOpenApp={openTargetApp}
          onOpenProject={openProjectTarget}
          onCycleWallpaper={cycleWallpaper}
          onSetWallpaper={setWallpaperById}
          onSetSfx={handleSetSfx}
          onSetLang={(l) => applyLanguage(l)}
          onSetReaderMode={(next) => applyReaderMode(next)}
          onPrintCv={handlePrintCv}
          onTileWindows={tileWindows}
          onResetDesktop={resetDesktop}
          onShadeWindow={toggleShade}
          onCloseWindow={closeWindow}
          getWindowSummary={getWindowSummary}
        />
      );
    }
    if (id === "experience") {
      return (
        <ExperienceLedgerApp data={localeData} onOpenApp={openTargetApp} />
      );
    }
    if (id === "contact") {
      return (
        <ContactMailApp
          data={localeData}
          onCopyEmail={handleCopyEmail}
          copied={copied}
        />
      );
    }
    if (id === "cv") {
      return <CVDocumentApp data={localeData} onPrint={handlePrintCv} />;
    }
    if (id === "netwalk") {
      return <NetWalkGameApp data={localeData} onPlayTone={playClick} />;
    }
    if (id === "netops") {
      return (
        <NetOpsMonApp
          data={localeData}
          onOpenApp={openTargetApp}
          onOpenProject={openProjectTarget}
        />
      );
    }
    if (id === "thesis") {
      return (
        <ThesisSpecApp data={localeData} onOpenProject={openProjectTarget} />
      );
    }
    if (id === "about") {
      return (
        <AboutSergioOSApp data={localeData} onOpenApp={openTargetApp} />
      );
    }
    return (
      <ControlPanelApp
        data={localeData}
        wallpapers={WALLPAPERS}
        wallpaperIdx={wallpaperIdx}
        onSelectWallpaper={(idx) => {
          playClick(820);
          setWallpaperIdx(idx);
        }}
        sfx={sfx}
        onToggleSfx={handleSetSfx}
        showNote={showNote}
        onToggleNote={(next) => {
          playClick(760);
          setShowNote(next);
        }}
        lang={lang}
        onSetLang={(l) => applyLanguage(l)}
        readerMode={readerMode}
        onToggleReaderMode={() => applyReaderMode(!readerMode)}
        onResetDesktop={resetDesktop}
      />
    );
  };

  // Mobile Archival Identity Card heading tag:
  // Strictly one <h1> in live DOM: only <h1> when on mobile home and NOT in Quick Reader Mode.
  const MobileCardHeading =
    readerMode || isMobileViewport === false ? "h2" : "h1";

  const activeMobileMeta = allWindows.find((a) => a.id === mobileApp);
  const hasAnyWindowOpen = Object.values(windows).some((w) => w?.open);
  const highlightReadmeDesktop = !hasStarted && !hasAnyWindowOpen;
  const highlightReadmeMobile = !hasStarted && !mobileApp;

  return (
    <>
      <div
        data-os-chrome="true"
        style={wallpaper.style}
        className="min-h-[100dvh] md:h-[100dvh] overflow-x-hidden md:overflow-hidden relative select-none transition-colors duration-300"
      >
        {/* TOP CLASSIC ARCHIVAL MENUBAR */}
        <header
          data-os-menu
          className="h-7 px-2.5 sm:px-3 bg-[#FAF8F3] border-b border-[#1C1B18] flex items-center justify-between text-[12px] text-[#1C1B18] relative z-50"
        >
          <div className="flex items-center gap-1">
            {/* Classic System 7 SergioOS Dropdown Menu (Desktop & Mobile) */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === "system"}
                aria-haspopup="menu"
                onClick={() => {
                  playClick(700);
                  setOpenMenu(openMenu === "system" ? null : "system");
                }}
                className={`inline-flex items-center gap-1.5 px-2 py-0.5 font-semibold tracking-tight transition-colors cursor-pointer ${
                  openMenu === "system"
                    ? "bg-[#1C1B18] text-[#FAF8F3]"
                    : "hover:bg-[#1C1B18] hover:text-[#FAF8F3]"
                }`}
              >
                <SystemEmblem className="w-3.5 h-3.5" />
                <span>SergioOS</span>
              </button>
              {openMenu === "system" && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-px w-56 bg-[#FAF8F3] border border-[#1C1B18] shadow-[3px_3px_0px_rgba(28,27,24,0.18)] py-1 z-50"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      openTargetApp("about");
                      setOpenMenu(null);
                    }}
                    className="w-full px-3 py-1.5 text-left text-xs hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                  >
                    {ui.menu.about}
                  </button>
                  <div className="my-1 border-t border-[#1C1B18]/15" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      openTargetApp("control");
                      setOpenMenu(null);
                    }}
                    className="w-full px-3 py-1.5 text-left text-xs hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                  >
                    {ui.menu.controlPanel}
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => applyReaderMode(!readerMode)}
                    className="w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                  >
                    <span>{ui.menu.quickReader}</span>
                    {readerMode && <span>✓</span>}
                  </button>
                  <div className="my-1 border-t border-[#1C1B18]/15" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={resetDesktop}
                    className="w-full px-3 py-1.5 text-left text-xs hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                  >
                    {ui.menu.resetLayout}
                  </button>
                </div>
              )}
            </div>

            {/* Interactive Desktop Menus */}
            <div className="hidden md:flex items-center">
              <div className="relative">
                <button
                  type="button"
                  aria-expanded={openMenu === "file"}
                  aria-haspopup="menu"
                  onClick={() => {
                    playClick(700);
                    setOpenMenu(openMenu === "file" ? null : "file");
                  }}
                  className={`px-2.5 py-0.5 text-[12px] cursor-pointer ${
                    openMenu === "file"
                      ? "bg-[#1C1B18] text-[#FAF8F3]"
                      : "hover:bg-[#1C1B18]/10"
                  }`}
                >
                  {ui.menu.file}
                </button>
                {openMenu === "file" && (
                  <div
                    role="menu"
                    className="absolute left-0 top-full mt-px w-56 bg-[#FAF8F3] border border-[#1C1B18] shadow-[3px_3px_0px_rgba(28,27,24,0.18)] py-1 z-50"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setOpenMenu(null);
                        setQuickQuery("");
                        setQuickSelectedIdx(0);
                        setQuickLaunchOpen(true);
                      }}
                      className="w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                    >
                      <span>{ui.menu.quickLaunch}</span>
                      <span style={monoStyle} className="text-[10px] opacity-65">
                        ⌘K
                      </span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handlePrintCv}
                      className="w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                    >
                      <span>{ui.menu.printCv}</span>
                      <span style={monoStyle} className="text-[10px] opacity-65">
                        A4
                      </span>
                    </button>
                    <div className="my-1 border-t border-[#1C1B18]/15" />
                    <button
                      type="button"
                      role="menuitem"
                      onClick={resetDesktop}
                      className="w-full px-3 py-1.5 text-left text-xs hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                    >
                      {ui.menu.resetLayout}
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={tileWindows}
                      className="w-full px-3 py-1.5 text-left text-xs hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                    >
                      {ui.menu.tileWindows}
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={closeAllWindows}
                      className="w-full px-3 py-1.5 text-left text-xs hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                    >
                      {ui.menu.closeAll}
                    </button>
                    <div className="my-1 border-t border-[#1C1B18]/15" />
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        handleCopyEmail();
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left text-xs hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                    >
                      {ui.menu.copyEmail}
                    </button>
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  type="button"
                  aria-expanded={openMenu === "view"}
                  aria-haspopup="menu"
                  onClick={() => {
                    playClick(700);
                    setOpenMenu(openMenu === "view" ? null : "view");
                  }}
                  className={`px-2.5 py-0.5 text-[12px] cursor-pointer ${
                    openMenu === "view"
                      ? "bg-[#1C1B18] text-[#FAF8F3]"
                      : "hover:bg-[#1C1B18]/10"
                  }`}
                >
                  {ui.menu.view}
                </button>
                {openMenu === "view" && (
                  <div
                    role="menu"
                    className="absolute left-0 top-full mt-px w-56 bg-[#FAF8F3] border border-[#1C1B18] shadow-[3px_3px_0px_rgba(28,27,24,0.18)] py-1 z-50"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => applyReaderMode(!readerMode)}
                      className="w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                    >
                      <span>{ui.menu.quickReader}</span>
                      <span style={monoStyle} className="text-[10px] opacity-65">
                        {readerMode ? "✓" : "⇧R"}
                      </span>
                    </button>
                    <div className="my-1 border-t border-[#1C1B18]/15" />
                    <div
                      style={monoStyle}
                      className="px-3 py-1 text-[9.5px] uppercase tracking-wider text-[#757166]"
                    >
                      {ui.menu.surfaceTexture}
                    </div>
                    {WALLPAPERS.map((wp, idx) => (
                      <button
                        key={wp.id}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          playClick(820);
                          setWallpaperIdx(idx);
                          setOpenMenu(null);
                        }}
                        className="w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                      >
                        <span>{getWallpaperName(wp, lang)}</span>
                        {wallpaperIdx === idx && <span>✓</span>}
                      </button>
                    ))}
                    <div className="my-1 border-t border-[#1C1B18]/15" />
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        playClick(760);
                        setShowNote((s) => !s);
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                    >
                      <span>{ui.menu.stickyNote}</span>
                      {showNote && <span>✓</span>}
                    </button>
                    <div className="my-1 border-t border-[#1C1B18]/15" />
                    <div
                      style={monoStyle}
                      className="px-3 py-1 text-[9.5px] uppercase tracking-wider text-[#757166]"
                    >
                      {ui.menu.language}
                    </div>
                    {[
                      { id: "en", label: "English (EN)" },
                      { id: "es", label: "Español (ES)" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          applyLanguage(item.id);
                          setOpenMenu(null);
                        }}
                        className="w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                      >
                        <span>{item.label}</span>
                        {lang === item.id && <span>✓</span>}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  type="button"
                  aria-expanded={openMenu === "apps"}
                  aria-haspopup="menu"
                  onClick={() => {
                    playClick(700);
                    setOpenMenu(openMenu === "apps" ? null : "apps");
                  }}
                  className={`px-2.5 py-0.5 text-[12px] cursor-pointer ${
                    openMenu === "apps"
                      ? "bg-[#1C1B18] text-[#FAF8F3]"
                      : "hover:bg-[#1C1B18]/10"
                  }`}
                >
                  {ui.menu.apps}
                </button>
                {openMenu === "apps" && (
                  <div
                    role="menu"
                    className="absolute left-0 top-full mt-px w-52 bg-[#FAF8F3] border border-[#1C1B18] shadow-[3px_3px_0px_rgba(28,27,24,0.18)] py-1 z-50"
                  >
                    {desktopApps.map((a) => (
                      <button
                        key={a.id}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          openTargetApp(a.id);
                          setOpenMenu(null);
                        }}
                        className="w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                      >
                        <span>{a.label}</span>
                        {windows[a.id]?.open && (
                          <span className="text-[10px]">
                            {windows[a.id].minimized ? "○" : "●"}
                          </span>
                        )}
                      </button>
                    ))}
                    <div className="my-1 border-t border-[#1C1B18]/15" />
                    <div
                      style={monoStyle}
                      className="px-3 py-1 text-[9.5px] uppercase tracking-wider text-[#757166]"
                    >
                      {ui.menu.deskAccessories}
                    </div>
                    {deskAccessories
                      .filter((da) => da.menuGroup === "apps")
                      .map((da) => (
                        <button
                          key={da.id}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            openTargetApp(da.id);
                            setOpenMenu(null);
                          }}
                          className="w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                        >
                          <span>{da.label}</span>
                          {windows[da.id]?.open && (
                            <span className="text-[10px] text-[#C24E27]">●</span>
                          )}
                        </button>
                      ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Menubar Tray */}
          <div style={monoStyle} className="flex items-center gap-1.5 sm:gap-2.5 text-[11px]">
            <span className="hidden xl:inline-flex items-center gap-1.5 text-[#C24E27] font-medium">
              <span className="w-1.5 h-1.5 bg-[#C24E27]" />
              <span>{profile.statusBadge}</span>
            </span>

            {/* Desktop OS | Quick Reader Segmented Switcher */}
            <div
              role="group"
              aria-label={ui.menu.quickReader}
              className="hidden md:inline-flex items-center border border-[#1C1B18] text-[10px] leading-none"
            >
              <button
                type="button"
                onClick={() => applyReaderMode(false)}
                aria-pressed={!readerMode}
                className={`px-2 py-0.5 cursor-pointer transition-colors ${
                  !readerMode
                    ? "bg-[#1C1B18] text-[#FAF8F3] font-semibold"
                    : "bg-[#FAF8F3] text-[#1C1B18] hover:bg-[#EFECE3]"
                }`}
              >
                {ui.menu.modeDesktop}
              </button>
              <button
                type="button"
                onClick={() => applyReaderMode(true)}
                aria-pressed={readerMode}
                className={`px-2 py-0.5 border-l border-[#1C1B18] cursor-pointer transition-colors ${
                  readerMode
                    ? "bg-[#C24E27] text-[#FAF8F3] font-semibold"
                    : "bg-[#FAF8F3] text-[#1C1B18] hover:bg-[#EFECE3]"
                }`}
              >
                {ui.menu.modeReader}
              </button>
            </div>

            {!showNote && (
              <button
                type="button"
                onClick={() => {
                  playClick(780);
                  setShowNote(true);
                  setNoteCollapsed(false);
                  raiseNoteZ();
                }}
                style={monoStyle}
                className="inline-flex items-center gap-1 px-1.5 py-0.5 border border-[#1C1B18]/60 bg-[#F5E9AA] text-[10px] font-medium text-[#1C1B18] hover:bg-[#1C1B18] hover:text-[#F5E9AA] transition-colors cursor-pointer"
              >
                <span>?</span>
                <span>{ui.note.reopenLabel}</span>
              </button>
            )}

            {/* Quick Launch trigger */}
            <button
              type="button"
              onClick={() => {
                playClick(800);
                setOpenMenu(null);
                setQuickQuery("");
                setQuickSelectedIdx(0);
                setQuickLaunchOpen(true);
              }}
              aria-label={ui.aria?.quickLaunchTrigger || "Open Quick Launch (Cmd/Ctrl+K)"}
              className="hidden md:inline-flex items-center gap-1 px-1.5 py-0.5 border border-[#1C1B18]/30 bg-[#EFECE3] text-[10px] text-[#1C1B18] hover:border-[#1C1B18] hover:bg-[#1C1B18] hover:text-[#FAF8F3] transition-colors cursor-pointer"
            >
              <Search size={10} />
              <span>⌘K</span>
            </button>

            {/* Bilingual EN | ES Switcher */}
            <div
              role="group"
              aria-label={ui.menu.language}
              className="inline-flex items-center border border-[#1C1B18] text-[10px] leading-none"
            >
              <button
                type="button"
                onClick={() => applyLanguage("en")}
                aria-pressed={lang === "en"}
                className={`px-1.5 py-0.5 cursor-pointer transition-colors ${
                  lang === "en"
                    ? "bg-[#1C1B18] text-[#FAF8F3] font-semibold"
                    : "bg-[#FAF8F3] text-[#1C1B18] hover:bg-[#EFECE3]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => applyLanguage("es")}
                aria-pressed={lang === "es"}
                className={`px-1.5 py-0.5 border-l border-[#1C1B18] cursor-pointer transition-colors ${
                  lang === "es"
                    ? "bg-[#1C1B18] text-[#FAF8F3] font-semibold"
                    : "bg-[#FAF8F3] text-[#1C1B18] hover:bg-[#EFECE3]"
                }`}
              >
                ES
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleSetSfx(!sfx)}
              aria-label={sfx ? ui.menu.muteSfx : ui.menu.enableSfx}
              className="p-0.5 hover:bg-[#1C1B18]/10 cursor-pointer"
            >
              {sfx ? <Volume2 size={13} /> : <VolumeX size={13} />}
            </button>
            <span className="text-[#1C1B18] hidden sm:inline">{clock}</span>
          </div>
        </header>

        {/* QUICK READER MODE (#reader — mounted with hidden for static SEO) */}
        <QuickReaderView
          data={localeData}
          active={readerMode}
          onExitReader={() => applyReaderMode(false)}
          onInspectProject={(projectId, tab) => openProjectTarget(projectId, tab)}
          onOpenApp={(appId) => openTargetApp(appId)}
          onCopyEmail={handleCopyEmail}
          copied={copied}
          onPrint={handlePrintCv}
        />

        {/* DESKTOP WORKSPACE (md+, hidden while Quick Reader Mode is active) */}
        <main
          ref={desktopRef}
          aria-label={ui.aria?.desktopWorkspace || "SergioOS Desktop Workspace"}
          hidden={readerMode}
          aria-hidden={readerMode}
          onPointerDown={(e) => {
            if (e.target === e.currentTarget) setSelectedIcon(null);
          }}
          className={
            readerMode
              ? "hidden"
              : "hidden md:block relative h-[calc(100dvh-1.75rem)] w-full overflow-hidden"
          }
        >
          {/* Swiss Editorial Desktop Watermark Centerpiece (dead-center of full viewport X & Y) */}
          <div
            aria-hidden="true"
            data-os-watermark="true"
            className={`pointer-events-none select-none fixed inset-0 flex items-center justify-center transition-colors duration-300 ${
              highlightReadmeDesktop ? "z-[25]" : "z-0"
            }`}
          >
            <div className="flex flex-col items-center text-center">
              <div
                style={monoStyle}
                className={`text-[9.5px] uppercase tracking-[0.22em] pl-[0.22em] mb-2 ${
                  highlightReadmeDesktop
                    ? "text-[#FAF8F3]/35"
                    : wallpaper.dark
                    ? "text-[#FAF8F3]/26"
                    : "text-[#1C1B18]/30"
                }`}
              >
                {ui.note.watermarkEyebrow}
              </div>
              <div
                style={serifStyle}
                className={`text-[46px] lg:text-[56px] leading-[1.02] tracking-[-0.02em] whitespace-nowrap ${
                  highlightReadmeDesktop
                    ? "text-[#FAF8F3]/30"
                    : wallpaper.dark
                    ? "text-[#FAF8F3]/22"
                    : "text-[#1C1B18]/22"
                }`}
              >
                {profile.shortName}
              </div>
              <div
                className={`w-24 h-px my-3 ${
                  highlightReadmeDesktop
                    ? "bg-[#FAF8F3]/25"
                    : wallpaper.dark
                    ? "bg-[#FAF8F3]/20"
                    : "bg-[#1C1B18]/20"
                }`}
              />
              <div
                style={monoStyle}
                className={`text-[10px] uppercase tracking-[0.16em] pl-[0.16em] whitespace-nowrap ${
                  highlightReadmeDesktop
                    ? "text-[#FAF8F3]/40"
                    : wallpaper.dark
                    ? "text-[#FAF8F3]/30"
                    : "text-[#1C1B18]/35"
                }`}
              >
                {ui.note.watermarkSubtitle}
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            style={monoStyle}
            className={`pointer-events-none absolute right-6 bottom-5 text-[10px] uppercase tracking-[0.14em] ${
              wallpaper.dark ? "text-[#FAF8F3]/25" : "text-[#1C1B18]/30"
            }`}
          >
            SERGIOOS · REV 2026 · 40.4168° N
          </div>

          {/* First-Visit Spotlight Veil (dims background until first app opens; keeps Note, Arrow & ReadMe bright) */}
          {highlightReadmeDesktop && (
            <div
              aria-hidden="true"
              data-os-start-scrim="true"
              className="pointer-events-none absolute inset-0 z-20 bg-[#1C1B18]/52 transition-opacity duration-300"
            />
          )}

          {/* Hand-Drawn Archival Ink Arrow bridging NOTE.TXT -> ReadMe.md icon (CSS-anchored: zero reload jump) */}
          {highlightReadmeDesktop && showNote && !noteCollapsed && !noteDragged && (
            <svg
              aria-hidden="true"
              data-os-start-arrow="true"
              viewBox="0 0 92 54"
              fill="none"
              className="pointer-events-none absolute z-30 overflow-visible right-[122px] top-[34px] w-[48px] lg:w-[74px] h-[46px]"
            >
              <path
                d="M 4 38 C 28 36, 52 24, 82 14"
                stroke="#1C1B18"
                strokeOpacity="0.45"
                strokeWidth="4"
                strokeLinecap="round"
                transform="translate(1.5, 2)"
              />
              <path
                d="M 4 38 C 28 36, 52 24, 82 14"
                stroke="#F5E9AA"
                strokeWidth="2.3"
                strokeLinecap="round"
              />
              <path
                d="M 70 9 L 84 13.5 L 75 24"
                stroke="#1C1B18"
                strokeOpacity="0.45"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="translate(1.5, 2)"
              />
              <path
                d="M 70 9 L 84 13.5 L 75 24"
                stroke="#F5E9AA"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}

          {/* Tactile Archival Butter-Yellow Post-it Note (NOTE.TXT — CSS right-anchored until dragged: zero reload jump) */}
          {showNote && (
            <aside
              ref={noteRef}
              aria-label={ui.note.title}
              data-os-note="desktop"
              onPointerDown={(e) => {
                if (!e.target.closest("button")) raiseNoteZ();
              }}
              style={
                noteDragged
                  ? {
                      left: notePos.x,
                      top: notePos.y,
                      zIndex: highlightReadmeDesktop ? Math.max(noteZ, 30) : noteZ,
                    }
                  : {
                      zIndex: highlightReadmeDesktop ? Math.max(noteZ, 30) : noteZ,
                    }
              }
              className={`absolute w-[280px] lg:w-[316px] 2xl:w-[332px] ${
                noteDragged ? "" : "right-[178px] lg:right-[206px] top-5"
              }`}
            >
              {!noteCollapsed && (
                <div aria-hidden="true" className="os-postit-shadow" />
              )}
              <div
                className={`relative text-[#1C1B18] ${
                  noteCollapsed ? "os-postit-collapsed" : "os-postit"
                }`}
              >
                <div
                  onPointerDown={startDragNote}
                  title={ui.note.dragHint}
                  className={`h-7 px-3 bg-[#E9DA8C] ${
                    noteCollapsed ? "" : "border-b border-[#1C1B18]/35"
                  } flex items-center justify-between gap-2 cursor-grab active:cursor-grabbing`}
                >
                  <span
                    style={monoStyle}
                    className="text-[10px] font-medium uppercase tracking-wider text-[#4C4520] truncate"
                  >
                    {ui.note.title}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      aria-label={
                        noteCollapsed ? ui.note.expandLabel : ui.note.collapseLabel
                      }
                      aria-expanded={!noteCollapsed}
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={() => {
                        playClick(700);
                        setNoteCollapsed((c) => !c);
                      }}
                      className="w-4 h-4 bg-[#FAF8F3]/75 border border-[#1C1B18]/45 text-[10px] leading-none flex items-center justify-center hover:bg-[#1C1B18] hover:text-[#F5E9AA] cursor-pointer"
                    >
                      {noteCollapsed ? "+" : "–"}
                    </button>
                    <button
                      type="button"
                      aria-label={ui.note.dismissLabel || ui.note.hide}
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={() => {
                        playClick(520);
                        setShowNote(false);
                      }}
                      className="w-4 h-4 bg-[#FAF8F3]/75 border border-[#1C1B18]/45 text-[10px] leading-none flex items-center justify-center hover:bg-[#C24E27] hover:text-[#FAF8F3] hover:border-[#C24E27] cursor-pointer"
                    >
                      ×
                    </button>
                  </div>
                </div>

                {!noteCollapsed && (
                  <div className="p-3.5 pb-4 space-y-2.5 select-text">
                    <div className="space-y-1">
                      <p className="font-semibold text-[13.5px] leading-snug text-[#1C1B18]">
                        {ui.note.heading}
                      </p>
                      <p className="text-[12px] leading-[1.45] text-[#2F2B17]">
                        {ui.note.intro}
                      </p>
                    </div>

                    <div className="px-3 py-2 bg-[#FAF8F3]/80 border border-[#1C1B18]/20 border-l-2 border-l-[#C24E27] space-y-1">
                      <div
                        style={monoStyle}
                        className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#C24E27]"
                      >
                        <span className="w-1.5 h-1.5 bg-[#C24E27] shrink-0" />
                        <span>{ui.note.startLabel}</span>
                      </div>
                      <p className="text-[12px] leading-[1.4] text-[#1C1B18]">
                        {ui.note.startTextBefore}{" "}
                        <strong
                          style={monoStyle}
                          className="px-1 py-0.5 bg-[#1C1B18] text-[#FAF8F3] text-[11px] font-medium"
                        >
                          {ui.note.startTargetName}
                        </strong>{" "}
                        {ui.note.startTextAfter}
                      </p>
                    </div>

                    <p
                      style={monoStyle}
                      className="pt-1.5 border-t border-[#1C1B18]/20 text-[10px] leading-snug text-[#5A5226] pr-3"
                    >
                      {ui.note.desktopTip}
                    </p>
                  </div>
                )}
              </div>
            </aside>
          )}

          {/* Right-Edge Column of Hand-Crafted Desktop Icons (Core 6 + NetWalk.da) */}
          <div
            data-os-desktop-icons="true"
            className="absolute right-5 top-5 flex flex-col gap-2.5"
          >
            {desktopApps.map((app) => {
              const Icon = app.Icon;
              const isSel = selectedIcon === app.id;
              const isStartHighlight =
                app.id === "readme" && highlightReadmeDesktop;
              return (
                <button
                  key={app.id}
                  type="button"
                  data-start-highlight={isStartHighlight ? "true" : undefined}
                  onClick={() => focusWindow(app.id)}
                  className={`group relative flex flex-col items-center gap-1 w-[94px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C24E27] transition-all ${
                    isStartHighlight
                      ? "z-30 os-start-beacon bg-[#FAF8F3] border-[1.5px] border-[#C24E27] py-1.5 px-1"
                      : "z-10"
                  }`}
                >
                  {isStartHighlight && (
                    <span
                      style={monoStyle}
                      className="os-start-tag px-1.5 py-0.5 bg-[#C24E27] text-[#FAF8F3] text-[8.5px] font-semibold uppercase tracking-[0.1em] leading-none"
                    >
                      ▼ {ui.note.startBadge}
                    </span>
                  )}
                  <span className="transition-transform duration-150 group-hover:-translate-y-0.5 group-active:translate-y-0">
                    <Icon className="w-10 h-10" />
                  </span>
                  <span
                    style={monoStyle}
                    className={`px-1.5 py-0.5 text-[10.5px] leading-tight whitespace-nowrap transition-colors ${
                      isStartHighlight
                        ? "bg-[#C24E27] text-[#FAF8F3] font-medium"
                        : isSel
                        ? "bg-[#1C1B18] text-[#FAF8F3]"
                        : wallpaper.dark
                        ? "text-[#FAF8F3] bg-[#1C1B18]/75 group-hover:bg-[#1C1B18]"
                        : "text-[#1C1B18] bg-[#FAF8F3]/80 group-hover:bg-[#FAF8F3]"
                    }`}
                  >
                    {app.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Classic Archival Draggable & Resizable Windows (Core 6 + Desk Accessories) */}
          {allWindows.map((app) => {
            const win = windows[app.id];
            if (!win) return null;
            const isVisible = win.open && !win.minimized;
            const isActive = focusedId === app.id && isVisible;
            const isDA = Boolean(app.da);
            const animState = winAnim[app.id];
            const animClass = !isVisible
              ? ""
              : animState === "minimizing"
              ? "os-win-minimize pointer-events-none"
              : animState === "closing"
              ? "os-win-close pointer-events-none"
              : "os-win-open";

            const frameStyle = win.maximized
              ? {
                  left: 14,
                  top: 12,
                  width: "calc(100% - 118px)",
                  height: "calc(100% - 76px)",
                  zIndex: win.z,
                }
              : {
                  left: win.x,
                  top: win.y,
                  width: win.w,
                  height: win.shaded ? 32 : win.h,
                  zIndex: win.z,
                };

            return (
              <section
                key={app.id}
                role="dialog"
                aria-label={app.title}
                aria-hidden={!isVisible}
                hidden={!isVisible}
                onPointerDown={() => {
                  if (focusedId !== app.id) focusWindow(app.id);
                }}
                style={frameStyle}
                className={`absolute ${
                  isVisible ? "flex" : "hidden"
                } flex-col bg-[#FAF8F3] border transition-shadow ${animClass} ${
                  isActive
                    ? "border-[#1C1B18] shadow-[5px_5px_0px_rgba(28,27,24,0.20)]"
                    : "border-[#1C1B18]/65 shadow-[2px_2px_0px_rgba(28,27,24,0.09)]"
                }`}
              >
                {/* Classic System 7 Titlebar */}
                <div
                  onPointerDown={(e) => startDragWindow(app.id, e)}
                  onDoubleClick={(e) => {
                    if (e.target.closest("button")) return;
                    if (!isDA) toggleMaximize(app.id);
                  }}
                  className={`h-8 px-2.5 ${
                    win.shaded ? "" : "border-b border-[#1C1B18]"
                  } flex items-center justify-between gap-2 shrink-0 select-none ${
                    win.maximized
                      ? "cursor-default"
                      : "cursor-grab active:cursor-grabbing"
                  } ${isActive ? "bg-[#F3F0E7]" : "bg-[#E7E3D9]"}`}
                  style={
                    isActive
                      ? {
                          backgroundImage:
                            "repeating-linear-gradient(to bottom, rgba(28,27,24,0.22) 0px, rgba(28,27,24,0.22) 1px, transparent 1px, transparent 3px)",
                          backgroundSize: "100% 18px",
                          backgroundPosition: "center",
                          backgroundRepeat: "no-repeat",
                        }
                      : undefined
                  }
                >
                  <button
                    type="button"
                    aria-label={`${ui.window.close} ${app.title}`}
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => closeWindow(app.id)}
                    className="w-4 h-4 bg-[#FAF8F3] border border-[#1C1B18] flex items-center justify-center text-[11px] leading-none text-[#1C1B18] hover:bg-[#C24E27] hover:text-[#FAF8F3] hover:border-[#C24E27] transition-colors cursor-pointer shrink-0"
                  >
                    ×
                  </button>

                  <span
                    style={monoStyle}
                    className={`px-3 py-0.5 text-[11px] font-medium truncate ${
                      isActive
                        ? "bg-[#FAF8F3] text-[#1C1B18]"
                        : "bg-[#E7E3D9] text-[#6B675D]"
                    }`}
                  >
                    {app.title}
                  </span>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      aria-label={`${ui.window.minimize} ${app.title}`}
                      title={ui.window.minimize}
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={() => minimizeWindow(app.id)}
                      className="w-4 h-4 bg-[#FAF8F3] border border-[#1C1B18] flex items-center justify-center text-[11px] leading-none text-[#1C1B18] hover:bg-[#1C1B18] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                    >
                      –
                    </button>
                    {!isDA && (
                      <button
                        type="button"
                        aria-label={
                          win.maximized
                            ? `${ui.window.restore} ${app.title}`
                            : `${ui.window.maximize} ${app.title}`
                        }
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={() => toggleMaximize(app.id)}
                        className="w-4 h-4 bg-[#FAF8F3] border border-[#1C1B18] flex items-center justify-center hover:bg-[#1C1B18] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                      >
                        <span className="w-2 h-2 border border-current block" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Window Body (mounted with hidden when shaded so DOM stays intact) */}
                <div
                  hidden={win.shaded}
                  className={`flex-1 overflow-hidden select-text ${
                    win.shaded ? "hidden" : "block"
                  }`}
                >
                  {renderApp(app.id, "desktop")}
                </div>

                {/* Classic System 7 Size Box (Bottom-Right Resize Handle, omitted on fixed DAs) */}
                {!isDA && !win.maximized && !win.shaded && (
                  <button
                    type="button"
                    aria-label={`${ui.window.resize} ${app.title}`}
                    onPointerDown={(e) => startResizeWindow(app.id, e)}
                    className="absolute bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize z-20 flex items-end justify-end p-[2px] bg-[#EFECE3]/90 border-t border-l border-[#1C1B18]/35 hover:bg-[#1C1B18] group"
                  >
                    <svg
                      viewBox="0 0 10 10"
                      className="w-2.5 h-2.5 text-[#1C1B18]/70 group-hover:text-[#FAF8F3]"
                      aria-hidden="true"
                    >
                      <line x1="2" y1="9" x2="9" y2="2" stroke="currentColor" strokeWidth="1.2" />
                      <line x1="5" y1="9" x2="9" y2="5" stroke="currentColor" strokeWidth="1.2" />
                      <line x1="8" y1="9" x2="9" y2="8" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                  </button>
                )}
              </section>
            );
          })}

          {/* Dynamic Archival Platinum Taskbar (Visible ONLY for Open / Minimized Windows) */}
          {openTaskbarWindows.length > 0 && (
            <nav
              aria-label={ui.window.dockAria}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100%-2rem)]"
            >
              <div className="os-dock-appear flex items-center gap-0.5 p-1 bg-[#FAF8F3] border border-[#1C1B18] shadow-[3px_3px_0px_rgba(28,27,24,0.18)] overflow-x-auto">
                {openTaskbarWindows.map((app) => {
                  const Icon = app.Icon;
                  const win = windows[app.id];
                  const isMin = win?.minimized;
                  const isAct = focusedId === app.id && !isMin;
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => handleDockClick(app.id)}
                      title={app.title}
                      aria-pressed={isAct}
                      className={`relative px-2 py-1.5 flex items-center gap-1.5 text-xs whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                        isAct
                          ? "bg-[#1C1B18] text-[#FAF8F3]"
                          : isMin
                          ? "text-[#1C1B18]/70 bg-[#EFECE3]/80 hover:bg-[#EAE6DC]"
                          : "text-[#1C1B18] hover:bg-[#EAE6DC]"
                      }`}
                    >
                      <Icon className="w-5 h-5 shrink-0" />
                      <span style={monoStyle} className="text-[11px]">
                        {app.label}
                      </span>
                      {!isAct && (
                        <span
                          className={`w-1.5 h-1.5 shrink-0 ${
                            isMin
                              ? "border border-[#C24E27] bg-transparent"
                              : "bg-[#C24E27]"
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </nav>
          )}
        </main>

        {/* COHESIVE MOBILE ARCHIVAL OS (<md, 390×844, hidden while Quick Reader is active) */}
        <div
          hidden={readerMode}
          aria-hidden={readerMode}
          className={
            readerMode
              ? "hidden"
              : `md:hidden min-h-[calc(100dvh-1.75rem)] ${
                  mobileApp ? "pb-16" : "pb-6"
                }`
          }
        >
          {mobileApp ? (
            <div className="h-[calc(100dvh-5.5rem)] m-1.5 flex flex-col bg-[#FAF8F3] border border-[#1C1B18] shadow-[3px_3px_0px_rgba(28,27,24,0.18)]">
              <div
                className="h-10 px-2 border-b border-[#1C1B18] bg-[#F3F0E7] flex items-center justify-between gap-2 shrink-0"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, rgba(28,27,24,0.18) 0px, rgba(28,27,24,0.18) 1px, transparent 1px, transparent 3px)",
                  backgroundSize: "100% 18px",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    playClick(560);
                    setMobileApp(null);
                  }}
                  style={monoStyle}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#FAF8F3] border border-[#1C1B18] text-[10.5px] font-medium text-[#1C1B18] cursor-pointer"
                >
                  <ArrowLeft size={12} />
                  <span>{ui.mobile.desktopBack}</span>
                </button>
                <span
                  style={monoStyle}
                  className="px-2.5 py-0.5 bg-[#FAF8F3] text-[11px] font-medium text-[#1C1B18] truncate"
                >
                  {activeMobileMeta?.label}
                </span>
                <button
                  type="button"
                  onClick={() => applyReaderMode(true)}
                  style={monoStyle}
                  className="px-2 py-1.5 bg-[#FAF8F3] border border-[#1C1B18] text-[10.5px] text-[#C24E27] font-medium cursor-pointer shrink-0"
                >
                  {ui.mobile.readerShort}
                </button>
              </div>
              <div className="flex-1 overflow-hidden select-text">
                {renderApp(mobileApp, "mobile")}
              </div>
            </div>
          ) : (
            <div className="p-3 space-y-3">
              {/* Archival Identity Card (<h1> + FIG.01 + Direct Quick Reader & CV.pdf CTAs) */}
              <section
                aria-label={ui.aria?.profileOverview || "Profile overview"}
                className="bg-[#FAF8F3] border border-[#1C1B18] shadow-[3px_3px_0px_rgba(28,27,24,0.16)] text-[#1C1B18]"
              >
                <div className="px-3 py-1.5 bg-[#EFECE3] border-b border-[#1C1B18]/25 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <span
                    style={monoStyle}
                    className="text-[9.5px] uppercase tracking-wider text-[#57544B]"
                  >
                    {ui.mobile.headerTag}
                  </span>
                  <span
                    style={monoStyle}
                    className="text-[9.5px] text-[#C24E27] font-semibold uppercase"
                  >
                    ■ {profile.statusBadge}
                  </span>
                </div>

                <div className="p-3.5 space-y-3">
                  <div className="flex items-start gap-3">
                    <figure className="shrink-0 w-[62px]">
                      <div className="p-1 bg-white border border-[#1C1B18]/30 shadow-[2px_2px_0px_rgba(28,27,24,0.1)]">
                        <Image
                          src="/profile.webp"
                          alt={profile.shortName}
                          width={62}
                          height={82}
                          preload
                          className="w-full aspect-[3/4] object-cover object-top"
                        />
                      </div>
                      <figcaption
                        style={monoStyle}
                        className="mt-1 text-[8.5px] uppercase tracking-wider text-[#757166] text-center"
                      >
                        FIG.01
                      </figcaption>
                    </figure>

                    <div className="min-w-0 flex-1 space-y-1">
                      <MobileCardHeading
                        style={serifStyle}
                        className="text-[26px] leading-[1.06] tracking-[-0.015em] text-[#1C1B18]"
                      >
                        {ui.readme.headlinePre}{" "}
                        <em className="italic text-[#C24E27]">
                          {ui.readme.headlineItalic}
                        </em>{" "}
                        {ui.readme.headlinePost}
                      </MobileCardHeading>
                      <p className="text-[11.5px] leading-snug text-[#45423B]">
                        {ui.mobile.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Primary Conversion Row: Quick Reader (20s) + CV.pdf */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => applyReaderMode(true)}
                      className="min-h-[42px] px-3 py-2 bg-[#1C1B18] text-[#FAF8F3] text-xs font-medium hover:bg-[#C24E27] transition-colors cursor-pointer"
                    >
                      {ui.mobile.primaryCta}
                    </button>
                    <button
                      type="button"
                      onClick={() => openTargetApp("cv")}
                      className="min-h-[42px] px-3 py-2 bg-[#EFECE3] border border-[#1C1B18] text-[#1C1B18] text-xs font-medium cursor-pointer"
                    >
                      {ui.mobile.secondaryCta}
                    </button>
                  </div>

                  {/* Contact & External Links Strip (GitHub conditional) */}
                  <div
                    style={monoStyle}
                    className={`grid gap-2 text-[11px] ${
                      profile.github ? "grid-cols-3" : "grid-cols-2"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="min-h-[38px] inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 border border-[#1C1B18]/25 bg-[#FAF8F3] text-[#1C1B18] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check size={12} className="text-[#C24E27]" />
                          <span className="text-[#C24E27]">{ui.readme.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} />
                          <span>{ui.readme.copyEmail}</span>
                        </>
                      )}
                    </button>

                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[38px] inline-flex items-center justify-center gap-1 px-2.5 py-1.5 border border-[#1C1B18]/25 bg-[#FAF8F3] text-[#1C1B18]"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight size={12} />
                    </a>

                    {profile.github ? (
                      <a
                        href={profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[38px] inline-flex items-center justify-center gap-1 px-2.5 py-1.5 border border-[#1C1B18]/25 bg-[#FAF8F3] text-[#1C1B18]"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight size={12} />
                      </a>
                    ) : null}
                  </div>
                </div>
              </section>

              {/* Tactile Archival Post-it Note (NOTE.TXT, plain text, directly above 2×3 Grid) */}
              {showNote && (
                <aside
                  aria-label={ui.note.title}
                  data-os-note="mobile"
                  className="relative"
                >
                  {!noteCollapsed && (
                    <div aria-hidden="true" className="os-postit-shadow" />
                  )}
                  <div
                    className={`relative text-[#1C1B18] ${
                      noteCollapsed ? "os-postit-collapsed" : "os-postit"
                    }`}
                  >
                    <div
                      className={`h-7 px-3 bg-[#E9DA8C] ${
                        noteCollapsed ? "" : "border-b border-[#1C1B18]/35"
                      } flex items-center justify-between gap-2`}
                    >
                      <span
                        style={monoStyle}
                        className="text-[10px] font-medium uppercase tracking-wider text-[#4C4520] truncate"
                      >
                        {ui.note.title}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          aria-label={
                            noteCollapsed ? ui.note.expandLabel : ui.note.collapseLabel
                          }
                          aria-expanded={!noteCollapsed}
                          onClick={() => {
                            playClick(700);
                            setNoteCollapsed((c) => !c);
                          }}
                          className="w-4 h-4 bg-[#FAF8F3]/75 border border-[#1C1B18]/45 text-[10px] leading-none flex items-center justify-center cursor-pointer"
                        >
                          {noteCollapsed ? "+" : "–"}
                        </button>
                        <button
                          type="button"
                          aria-label={ui.note.dismissLabel || ui.note.hide}
                          onClick={() => {
                            playClick(520);
                            setShowNote(false);
                          }}
                          className="w-4 h-4 bg-[#FAF8F3]/75 border border-[#1C1B18]/45 text-[10px] leading-none flex items-center justify-center cursor-pointer"
                        >
                          ×
                        </button>
                      </div>
                    </div>

                    {!noteCollapsed && (
                      <div className="p-3.5 pb-4 space-y-2.5">
                        <p className="text-[12px] leading-[1.45] text-[#2F2B17]">
                          {ui.note.mobileIntro}
                        </p>
                        <p className="px-2.5 py-2 bg-[#FAF8F3]/80 border border-[#1C1B18]/20 border-l-2 border-l-[#C24E27] text-[12px] leading-snug text-[#1C1B18]">
                          {ui.note.mobileStartBefore}{" "}
                          <strong
                            style={monoStyle}
                            className="px-1 py-0.5 bg-[#1C1B18] text-[#FAF8F3] text-[10.5px] font-medium"
                          >
                            {ui.note.startTargetName}
                          </strong>{" "}
                          {ui.note.mobileStartAfter}
                        </p>
                      </div>
                    )}
                  </div>
                </aside>
              )}

              {/* Strictly Symmetric 2×3 Mobile App Grid (6 Core Apps) */}
              <div className="grid grid-cols-2 gap-2.5">
                {apps.map((app) => {
                  const Icon = app.Icon;
                  const isStartCard =
                    app.id === "readme" && highlightReadmeMobile;
                  return (
                    <button
                      key={app.id}
                      type="button"
                      data-start-highlight={isStartCard ? "true" : undefined}
                      onClick={() => openTargetApp(app.id)}
                      className={`relative flex flex-col items-start min-h-[90px] p-3.5 bg-[#FAF8F3] border shadow-[3px_3px_0px_rgba(28,27,24,0.14)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none gap-2 text-left transition-all cursor-pointer ${
                        isStartCard
                          ? "os-start-beacon border-[#C24E27] border-[1.5px]"
                          : highlightReadmeMobile
                          ? "border-[#1C1B18]/50 opacity-45"
                          : "border-[#1C1B18]"
                      }`}
                    >
                      {isStartCard && (
                        <span
                          style={monoStyle}
                          className="os-start-tag absolute top-2 right-2 px-1.5 py-0.5 bg-[#C24E27] text-[#FAF8F3] text-[8.5px] font-semibold uppercase tracking-[0.08em] leading-none"
                        >
                          {ui.note.startBadge}
                        </span>
                      )}
                      <Icon className="w-9 h-9" />
                      <div>
                        <div
                          style={monoStyle}
                          className={`text-xs font-semibold ${
                            isStartCard ? "text-[#C24E27]" : "text-[#1C1B18]"
                          }`}
                        >
                          {app.label}
                        </div>
                        <div className="text-[11px] text-[#6B675D]">
                          {app.subtitle}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Compact System Utility Bar (Surface, NetWalk.da, Prefs, Quick Launch) */}
              <div className="min-h-10 px-3 py-1.5 bg-[#EFECE3] border border-[#1C1B18] flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <button
                  type="button"
                  onClick={cycleWallpaper}
                  style={monoStyle}
                  className="text-[#1C1B18] hover:text-[#C24E27] cursor-pointer truncate"
                >
                  {ui.mobile.surfaceLabel}: <strong>{wallpaperName}</strong>
                </button>
                <div className="flex items-center gap-1.5 shrink-0">
                  {!showNote && (
                    <button
                      type="button"
                      onClick={() => {
                        playClick(780);
                        setShowNote(true);
                        setNoteCollapsed(false);
                      }}
                      style={monoStyle}
                      className="px-2 py-0.5 bg-[#F5E9AA] border border-[#1C1B18]/60 text-[10px] font-medium text-[#1C1B18] cursor-pointer"
                    >
                      ? {ui.note.reopenLabel}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => openTargetApp("netwalk")}
                    style={monoStyle}
                    className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#FAF8F3] border border-[#C24E27]/70 text-[10px] font-medium text-[#1C1B18] hover:bg-[#C24E27] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                  >
                    <NetWalkIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>{ui.apps.netwalk.short}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openTargetApp("control")}
                    style={monoStyle}
                    className="px-2 py-0.5 bg-[#FAF8F3] border border-[#1C1B18]/40 text-[10px] text-[#1C1B18] cursor-pointer"
                  >
                    {ui.mobile.controlLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playClick(800);
                      setQuickQuery("");
                      setQuickSelectedIdx(0);
                      setQuickLaunchOpen(true);
                    }}
                    style={monoStyle}
                    className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#FAF8F3] border border-[#1C1B18]/40 text-[10px] text-[#1C1B18] cursor-pointer"
                  >
                    <Search size={10} />
                    <span>⌘K</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Contextual Bottom Mobile App Switcher (Visible ONLY while inside an app) */}
          {mobileApp && (
            <nav
              aria-label={ui.window.dockAria}
              className="fixed bottom-0 inset-x-0 z-40 bg-[#EFECE3] border-t border-[#1C1B18] pb-[env(safe-area-inset-bottom)]"
            >
              <div className="grid grid-cols-6 h-12">
                {apps.map((app) => {
                  const Icon = app.Icon;
                  const isAct = mobileApp === app.id;
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => {
                        playClick(760);
                        setHasStarted(true);
                        setMobileApp(isAct ? null : app.id);
                      }}
                      aria-pressed={isAct}
                      className={`flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer border-r last:border-r-0 border-[#1C1B18]/15 ${
                        isAct
                          ? "bg-[#1C1B18] text-[#FAF8F3]"
                          : "text-[#1C1B18] active:bg-[#E2DDD0]"
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span
                        style={monoStyle}
                        className="text-[9px] leading-none truncate max-w-full px-0.5"
                      >
                        {app.short}
                      </span>
                    </button>
                  );
                })}
              </div>
            </nav>
          )}
        </div>

        {/* QUICK LAUNCH COMMAND PALETTE (Cmd/Ctrl + K) */}
        {quickLaunchOpen && (
          <div
            onPointerDown={(e) => {
              if (e.target === e.currentTarget) setQuickLaunchOpen(false);
            }}
            className="fixed inset-0 z-[100] bg-[#1C1B18]/30 flex items-start justify-center pt-[12vh] px-4"
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={ui.quickLaunch.title}
              className="w-full max-w-lg bg-[#FAF8F3] border border-[#1C1B18] shadow-[6px_6px_0px_rgba(28,27,24,0.24)] overflow-hidden"
            >
              {/* System 7 Pinstripe Palette Header */}
              <div
                className="h-7 px-2.5 border-b border-[#1C1B18] bg-[#F3F0E7] flex items-center justify-between gap-2"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, rgba(28,27,24,0.22) 0px, rgba(28,27,24,0.22) 1px, transparent 1px, transparent 3px)",
                  backgroundSize: "100% 16px",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              >
                <button
                  type="button"
                  aria-label={ui.aria?.closeQuickLaunch || "Close Quick Launch"}
                  onClick={() => setQuickLaunchOpen(false)}
                  className="w-4 h-4 bg-[#FAF8F3] border border-[#1C1B18] flex items-center justify-center text-[11px] leading-none text-[#1C1B18] hover:bg-[#C24E27] hover:text-[#FAF8F3] cursor-pointer"
                >
                  ×
                </button>
                <span
                  style={monoStyle}
                  className="px-2.5 py-0.5 bg-[#FAF8F3] text-[10.5px] font-medium text-[#1C1B18]"
                >
                  {ui.quickLaunch.title}
                </span>
                <span className="w-4" />
              </div>

              {/* Search Input */}
              <div className="px-3.5 py-2.5 border-b border-[#1C1B18]/20 bg-[#FAF8F3] flex items-center gap-2.5">
                <Search size={14} className="text-[#757166] shrink-0" />
                <input
                  ref={quickInputRef}
                  type="text"
                  value={quickQuery}
                  onChange={(e) => {
                    setQuickQuery(e.target.value);
                    setQuickSelectedIdx(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setQuickSelectedIdx((i) =>
                        quickLaunchItems.length
                          ? (i + 1) % quickLaunchItems.length
                          : 0
                      );
                    } else if (e.key === "ArrowUp") {
                      e.preventDefault();
                      setQuickSelectedIdx((i) =>
                        quickLaunchItems.length
                          ? (i - 1 + quickLaunchItems.length) %
                            quickLaunchItems.length
                          : 0
                      );
                    } else if (e.key === "Enter") {
                      e.preventDefault();
                      executeQuickLaunchItem(quickLaunchItems[quickSelectedIdx]);
                    }
                  }}
                  placeholder={ui.quickLaunch.placeholder}
                  className="flex-1 bg-transparent outline-none text-xs text-[#1C1B18] placeholder:text-[#757166]"
                />
              </div>

              {/* Filtered Results */}
              <div className="max-h-72 overflow-y-auto divide-y divide-[#1C1B18]/10">
                {quickLaunchItems.length === 0 ? (
                  <div
                    style={monoStyle}
                    className="px-4 py-6 text-center text-xs text-[#757166]"
                  >
                    {ui.quickLaunch.empty}
                  </div>
                ) : (
                  quickLaunchItems.map((item, idx) => {
                    const active = idx === quickSelectedIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setQuickSelectedIdx(idx)}
                        onClick={() => executeQuickLaunchItem(item)}
                        className={`w-full px-3.5 py-2 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          active
                            ? "bg-[#1C1B18] text-[#FAF8F3]"
                            : "text-[#1C1B18] hover:bg-[#EFECE3]"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-medium truncate">
                            {item.label}
                          </div>
                          <div
                            style={monoStyle}
                            className={`text-[9.5px] uppercase tracking-wider ${
                              active ? "text-[#E38D61]" : "text-[#757166]"
                            }`}
                          >
                            {item.group}
                          </div>
                        </div>
                        <span
                          style={monoStyle}
                          className={`text-[10.5px] shrink-0 ${
                            active ? "text-[#FAF8F3]/80" : "text-[#757166]"
                          }`}
                        >
                          {item.meta}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Footer Key Hint */}
              <div
                style={monoStyle}
                className="h-6 px-3 border-t border-[#1C1B18]/20 bg-[#EFECE3] flex items-center justify-between text-[10px] text-[#6B675D]"
              >
                <span>{ui.quickLaunch.hint}</span>
                <span>{quickLaunchItems.length}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* DEDICATED A4 PRINT ROOT (hidden on screen, sole output in @media print) */}
      <PrintableCVDossier data={localeData} isPrintRoot />
    </>
  );
}
