"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, Copy, Volume2, VolumeX } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import {
  ExperienceLedgerIcon,
  MailStampIcon,
  ReadMeIcon,
  SystemEmblem,
  SystemsFolderIcon,
  TerminalBoxIcon,
} from "@/components/os/OSIcons";
import {
  ContactMailApp,
  ExperienceLedgerApp,
  ReadMeApp,
  SystemsFinderApp,
  TerminalApp,
} from "@/components/os/OSApps";

const monoStyle = {
  fontFamily: "var(--font-os-mono), ui-monospace, monospace",
};

const APPS = [
  { id: "readme", label: "ReadMe.md", title: "ReadMe.md — Dossier", Icon: ReadMeIcon },
  { id: "systems", label: "Systems", title: "Systems — Finder", Icon: SystemsFolderIcon },
  { id: "terminal", label: "Terminal", title: "Terminal — zsh (arm64)", Icon: TerminalBoxIcon },
  { id: "experience", label: "Experience", title: "Experience — Ledger", Icon: ExperienceLedgerIcon },
  { id: "contact", label: "Mail", title: "Mail — New Dispatch", Icon: MailStampIcon },
];

const WALLPAPERS = [
  {
    id: "putty",
    name: "Warm Putty",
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
    dark: true,
    style: {
      backgroundColor: "#242320",
      backgroundImage:
        "radial-gradient(rgba(250, 248, 243, 0.10) 0.75px, transparent 0.75px)",
      backgroundSize: "6px 6px",
    },
  },
];

function getInitialWindows(vw = 1280) {
  const safeRight = Math.max(400, vw - 125);
  const readmeW = Math.min(585, Math.max(460, Math.round(vw * 0.44)));
  const termW = Math.min(490, Math.max(380, Math.round(vw * 0.36)));
  const termX = Math.max(60, Math.min(readmeW + 64, safeRight - termW));

  return {
    readme: { open: true, maximized: false, x: 40, y: 24, w: readmeW, h: 555, z: 22 },
    terminal: { open: true, maximized: false, x: termX, y: 92, w: termW, h: 405, z: 18 },
    systems: { open: false, maximized: false, x: 110, y: 42, w: 710, h: 480, z: 12 },
    experience: { open: false, maximized: false, x: 155, y: 58, w: 640, h: 500, z: 10 },
    contact: { open: false, maximized: false, x: 240, y: 84, w: 460, h: 365, z: 10 },
  };
}

export default function SergioOS() {
  const [windows, setWindows] = useState(() => getInitialWindows(1280));
  const [focusedId, setFocusedId] = useState("readme");
  const [topZ, setTopZ] = useState(30);
  const [selectedIcon, setSelectedIcon] = useState("readme");
  const [mobileApp, setMobileApp] = useState(null);

  const [openMenu, setOpenMenu] = useState(null);
  const [wallpaperIdx, setWallpaperIdx] = useState(0);
  const [showNote, setShowNote] = useState(true);
  const [sfx, setSfx] = useState(true);
  const [clock, setClock] = useState("Madrid");
  const [copied, setCopied] = useState(false);

  const audioRef = useRef(null);
  const wallpaper = WALLPAPERS[wallpaperIdx];

  // Keep windows cleanly within bounds on viewport resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 768) return;
      setWindows((prev) => {
        const next = { ...prev };
        Object.keys(next).forEach((k) => {
          next[k] = {
            ...next[k],
            x: Math.min(next[k].x, Math.max(16, window.innerWidth - 260)),
            y: Math.min(next[k].y, Math.max(12, window.innerHeight - 160)),
          };
        });
        return next;
      });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Madrid live clock
  useEffect(() => {
    const tick = () => {
      try {
        const str = new Intl.DateTimeFormat("en-GB", {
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
  }, []);

  // Close menubar dropdown on outside click
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e) => {
      if (!e.target.closest("[data-os-menu]")) setOpenMenu(null);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [openMenu]);

  const playClick = (freq = 780, force = false) => {
    if (!sfx && !force) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioRef.current) audioRef.current = new AudioCtx();
      const ctx = audioRef.current;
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
      // Ignore browser autoplay restrictions
    }
  };

  const focusWindow = (id) => {
    playClick(760);
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setFocusedId(id);
    setSelectedIcon(id);
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], open: true, z: nextZ },
    }));
  };

  const closeWindow = (id) => {
    playClick(520);
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], open: false, maximized: false },
    }));
    if (focusedId === id) setFocusedId(null);
  };

  const toggleMaximize = (id) => {
    playClick(840);
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setFocusedId(id);
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], maximized: !prev[id].maximized, z: nextZ },
    }));
  };

  const tileWindows = () => {
    playClick(700);
    const vw = typeof window !== "undefined" ? window.innerWidth : 1360;
    const vh = typeof window !== "undefined" ? window.innerHeight : 820;
    const openIds = APPS.map((a) => a.id).filter((id) => windows[id].open);
    if (!openIds.length) return;
    const usableW = Math.max(640, vw - 140);
    const cols = openIds.length === 1 ? 1 : 2;
    const rows = Math.ceil(openIds.length / cols);
    const cellW = Math.floor((usableW - 24 * (cols + 1)) / cols);
    const cellH = Math.floor((vh - 110 - 18 * (rows + 1)) / rows);

    setWindows((prev) => {
      const next = { ...prev };
      openIds.forEach((id, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        next[id] = {
          ...next[id],
          maximized: false,
          x: 24 + col * (cellW + 18),
          y: 20 + row * (cellH + 16),
          w: cellW,
          h: Math.max(260, cellH),
        };
      });
      return next;
    });
    setOpenMenu(null);
  };

  const closeAllWindows = () => {
    playClick(460);
    setWindows((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        next[k] = { ...next[k], open: false, maximized: false };
      });
      return next;
    });
    setFocusedId(null);
    setOpenMenu(null);
  };

  const resetDesktop = () => {
    playClick(740);
    const vw = typeof window !== "undefined" ? window.innerWidth : 1360;
    setWindows(getInitialWindows(vw));
    setFocusedId("readme");
    setShowNote(true);
    setOpenMenu(null);
  };

  const cycleWallpaper = () => {
    playClick(860);
    const nextIdx = (wallpaperIdx + 1) % WALLPAPERS.length;
    setWallpaperIdx(nextIdx);
    return WALLPAPERS[nextIdx].name;
  };

  const handleCopyEmail = async () => {
    playClick(820);
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const mailSubject = `Junior Engineering Opportunity — ${PROFILE.shortName}`;
      window.location.assign(
        `mailto:${PROFILE.email}?subject=${encodeURIComponent(mailSubject)}`
      );
    }
  };

  const startDrag = (id, e) => {
    if (e.target.closest("button")) return;
    if (windows[id].maximized) return;
    focusWindow(id);

    const startX = e.clientX;
    const startY = e.clientY;
    const orig = windows[id];

    const onMove = (ev) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      setWindows((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          x: Math.max(8, Math.min(window.innerWidth - 220, orig.x + dx)),
          y: Math.max(6, Math.min(window.innerHeight - 130, orig.y + dy)),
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

  const renderApp = (id) => {
    if (id === "readme") {
      return (
        <ReadMeApp
          onOpenApp={(target) => {
            if (typeof window !== "undefined" && window.innerWidth < 768) {
              setMobileApp(target);
            } else {
              focusWindow(target);
            }
          }}
          onCopyEmail={handleCopyEmail}
          copied={copied}
        />
      );
    }
    if (id === "systems") return <SystemsFinderApp />;
    if (id === "terminal") {
      return (
        <TerminalApp
          onOpenApp={(target) => {
            if (typeof window !== "undefined" && window.innerWidth < 768) {
              setMobileApp(target);
            } else {
              focusWindow(target);
            }
          }}
          onCycleWallpaper={cycleWallpaper}
        />
      );
    }
    if (id === "experience") return <ExperienceLedgerApp />;
    return <ContactMailApp onCopyEmail={handleCopyEmail} copied={copied} />;
  };

  return (
    <div
      style={wallpaper.style}
      className="min-h-[100dvh] md:h-[100dvh] overflow-x-hidden md:overflow-hidden relative select-none transition-colors duration-300"
    >
      {/* TOP CLASSIC ARCHIVAL MENUBAR */}
      <header
        data-os-menu
        className="h-7 px-3 bg-[#FAF8F3] border-b border-[#1C1B18] flex items-center justify-between text-[12px] text-[#1C1B18] relative z-50"
      >
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={resetDesktop}
            className="inline-flex items-center gap-1.5 px-2 py-0.5 font-semibold tracking-tight hover:bg-[#1C1B18] hover:text-[#FAF8F3] transition-colors cursor-pointer"
          >
            <SystemEmblem className="w-3.5 h-3.5" />
            <span>SergioOS</span>
          </button>

          {/* Interactive Desktop Menus */}
          <div className="hidden md:flex items-center">
            <div className="relative">
              <button
                type="button"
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
                File
              </button>
              {openMenu === "file" && (
                <div className="absolute left-0 top-full mt-px w-48 bg-[#FAF8F3] border border-[#1C1B18] shadow-[3px_3px_0px_rgba(28,27,24,0.18)] py-1 z-50">
                  <button
                    type="button"
                    onClick={resetDesktop}
                    className="w-full px-3 py-1.5 text-left text-xs hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                  >
                    Reset Desktop Layout
                  </button>
                  <button
                    type="button"
                    onClick={tileWindows}
                    className="w-full px-3 py-1.5 text-left text-xs hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                  >
                    Tile Open Windows
                  </button>
                  <button
                    type="button"
                    onClick={closeAllWindows}
                    className="w-full px-3 py-1.5 text-left text-xs hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                  >
                    Close All Windows
                  </button>
                  <div className="my-1 border-t border-[#1C1B18]/15" />
                  <button
                    type="button"
                    onClick={() => {
                      handleCopyEmail();
                      setOpenMenu(null);
                    }}
                    className="w-full px-3 py-1.5 text-left text-xs hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                  >
                    Copy Email Address
                  </button>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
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
                View
              </button>
              {openMenu === "view" && (
                <div className="absolute left-0 top-full mt-px w-48 bg-[#FAF8F3] border border-[#1C1B18] shadow-[3px_3px_0px_rgba(28,27,24,0.18)] py-1 z-50">
                  <div
                    style={monoStyle}
                    className="px-3 py-1 text-[9.5px] uppercase tracking-wider text-[#757166]"
                  >
                    Surface Texture
                  </div>
                  {WALLPAPERS.map((wp, idx) => (
                    <button
                      key={wp.id}
                      type="button"
                      onClick={() => {
                        playClick(820);
                        setWallpaperIdx(idx);
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                    >
                      <span>{wp.name}</span>
                      {wallpaperIdx === idx && <span>✓</span>}
                    </button>
                  ))}
                  <div className="my-1 border-t border-[#1C1B18]/15" />
                  <button
                    type="button"
                    onClick={() => {
                      playClick(760);
                      setShowNote((s) => !s);
                      setOpenMenu(null);
                    }}
                    className="w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                  >
                    <span>Desktop Sticky Note</span>
                    {showNote && <span>✓</span>}
                  </button>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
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
                Apps
              </button>
              {openMenu === "apps" && (
                <div className="absolute left-0 top-full mt-px w-44 bg-[#FAF8F3] border border-[#1C1B18] shadow-[3px_3px_0px_rgba(28,27,24,0.18)] py-1 z-50">
                  {APPS.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => {
                        focusWindow(a.id);
                        setOpenMenu(null);
                      }}
                      className="w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-[#1C1B18] hover:text-[#FAF8F3] cursor-pointer"
                    >
                      <span>{a.label}</span>
                      {windows[a.id].open && <span className="text-[10px]">●</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Menubar Tray */}
        <div style={monoStyle} className="flex items-center gap-3 text-[11px]">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[#C24E27] font-medium">
            <span className="w-1.5 h-1.5 bg-[#C24E27]" />
            <span>{PROFILE.statusBadge}</span>
          </span>
          <button
            type="button"
            onClick={() => {
              const next = !sfx;
              setSfx(next);
              if (next) playClick(880, true);
            }}
            aria-label={sfx ? "Mute OS click sound" : "Enable OS click sound"}
            className="p-0.5 hover:bg-[#1C1B18]/10 cursor-pointer"
          >
            {sfx ? <Volume2 size={13} /> : <VolumeX size={13} />}
          </button>
          <span className="text-[#1C1B18]">{clock}</span>
        </div>
      </header>

      {/* DESKTOP WORKSPACE (md+) */}
      <main
        onPointerDown={(e) => {
          if (e.target === e.currentTarget) setSelectedIcon(null);
        }}
        className="hidden md:block relative h-[calc(100dvh-1.75rem)] w-full overflow-hidden"
      >
        <div
          aria-hidden="true"
          style={monoStyle}
          className={`pointer-events-none absolute right-6 bottom-5 text-[10px] uppercase tracking-[0.14em] ${
            wallpaper.dark ? "text-[#FAF8F3]/25" : "text-[#1C1B18]/30"
          }`}
        >
          SERGIO SANCHEZ · MADRID · REV 2026
        </div>

        {/* Classic Butter-Yellow Desktop Sticky Note */}
        {showNote && (
          <aside className="absolute left-10 bottom-6 w-[245px] bg-[#F5E9AA] border border-[#1C1B18]/75 shadow-[3px_3px_0px_rgba(28,27,24,0.16)] text-[#1C1B18] z-10">
            <div className="h-5 px-2 bg-[#E9DA8C] border-b border-[#1C1B18]/35 flex items-center justify-between">
              <span style={monoStyle} className="text-[9px] uppercase tracking-wider text-[#5A5226]">
                NOTE.TXT
              </span>
              <button
                type="button"
                aria-label="Hide sticky note"
                onClick={() => {
                  playClick(520);
                  setShowNote(false);
                }}
                className="w-3 h-3 border border-[#1C1B18]/40 text-[9px] leading-none flex items-center justify-center hover:bg-[#1C1B18] hover:text-[#F5E9AA] cursor-pointer"
              >
                ×
              </button>
            </div>
            <div className="p-3.5 text-[12px] leading-[1.55] space-y-2">
              <p className="font-medium">Welcome to SergioOS.</p>
              <p className="text-[#3C371C]">
                Click any icon on the right, drag windows, or run{" "}
                <code style={monoStyle} className="text-[11px] bg-black/10 px-1">
                  open systems
                </code>{" "}
                in Terminal.
              </p>
              <button
                type="button"
                onClick={handleCopyEmail}
                style={monoStyle}
                className="inline-flex items-center gap-1.5 pt-1 text-[10.5px] font-medium underline underline-offset-2 text-[#1C1B18] hover:text-[#C24E27] cursor-pointer"
              >
                {copied ? <Check size={11} /> : <Copy size={11} />}
                <span>{copied ? "Email copied!" : "Copy my email"}</span>
              </button>
            </div>
          </aside>
        )}

        {/* Right-Edge Column of Bespoke Hand-Crafted Desktop Icons */}
        <div className="absolute right-5 top-5 flex flex-col gap-4 z-10">
          {APPS.map((app) => {
            const Icon = app.Icon;
            const isSel = selectedIcon === app.id;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => focusWindow(app.id)}
                className="group flex flex-col items-center gap-1 w-[84px] cursor-pointer focus-visible:outline-none"
              >
                <span className="transition-transform duration-150 group-hover:-translate-y-0.5 group-active:translate-y-0">
                  <Icon className="w-11 h-11" />
                </span>
                <span
                  style={monoStyle}
                  className={`px-1.5 py-0.5 text-[10.5px] leading-tight transition-colors ${
                    isSel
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

        {/* Classic Archival Draggable Windows */}
        {APPS.map((app) => {
          const win = windows[app.id];
          if (!win.open) return null;
          const isActive = focusedId === app.id;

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
                height: win.h,
                zIndex: win.z,
              };

          return (
            <section
              key={app.id}
              onPointerDown={() => {
                if (focusedId !== app.id) focusWindow(app.id);
              }}
              style={frameStyle}
              className={`absolute flex flex-col bg-[#FAF8F3] border transition-shadow ${
                isActive
                  ? "border-[#1C1B18] shadow-[5px_5px_0px_rgba(28,27,24,0.20)]"
                  : "border-[#1C1B18]/65 shadow-[2px_2px_0px_rgba(28,27,24,0.09)]"
              }`}
            >
              <div
                onPointerDown={(e) => startDrag(app.id, e)}
                onDoubleClick={() => toggleMaximize(app.id)}
                className={`h-8 px-2.5 border-b border-[#1C1B18] flex items-center justify-between gap-2 shrink-0 select-none ${
                  win.maximized ? "cursor-default" : "cursor-grab active:cursor-grabbing"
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
                  aria-label={`Close ${app.title}`}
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

                <button
                  type="button"
                  aria-label={win.maximized ? `Restore ${app.title}` : `Maximize ${app.title}`}
                  onClick={() => toggleMaximize(app.id)}
                  className="w-4 h-4 bg-[#FAF8F3] border border-[#1C1B18] flex items-center justify-center hover:bg-[#1C1B18] hover:text-[#FAF8F3] transition-colors cursor-pointer shrink-0"
                >
                  <span className="w-2 h-2 border border-current block" />
                </button>
              </div>

              <div className="flex-1 overflow-hidden select-text">
                {renderApp(app.id)}
              </div>
            </section>
          );
        })}

        {/* Crisp Archival Platinum Taskbar Dock */}
        <nav
          aria-label="Application dock"
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40"
        >
          <div className="flex items-center gap-1 p-1 bg-[#FAF8F3] border border-[#1C1B18] shadow-[3px_3px_0px_rgba(28,27,24,0.18)]">
            {APPS.map((app) => {
              const Icon = app.Icon;
              const isOpen = windows[app.id].open;
              const isAct = focusedId === app.id && isOpen;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => focusWindow(app.id)}
                  title={app.title}
                  className={`relative px-2.5 py-1.5 flex items-center gap-2 text-xs transition-colors cursor-pointer ${
                    isAct
                      ? "bg-[#1C1B18] text-[#FAF8F3]"
                      : "text-[#1C1B18] hover:bg-[#EAE6DC]"
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span style={monoStyle} className="text-[11px]">
                    {app.label}
                  </span>
                  {isOpen && !isAct && (
                    <span className="w-1.5 h-1.5 bg-[#C24E27] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </main>

      {/* COHESIVE MOBILE ARCHIVAL OS (<md) */}
      <div className="md:hidden min-h-[calc(100dvh-1.75rem)] pb-6">
        {mobileApp ? (
          <div className="h-[calc(100dvh-3.5rem)] m-3 flex flex-col bg-[#FAF8F3] border border-[#1C1B18] shadow-[3px_3px_0px_rgba(28,27,24,0.18)]">
            <div
              className="h-9 px-2.5 border-b border-[#1C1B18] bg-[#F3F0E7] flex items-center justify-between gap-2 shrink-0"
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
                className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#FAF8F3] border border-[#1C1B18] text-[10.5px] font-medium text-[#1C1B18] cursor-pointer"
              >
                <ArrowLeft size={11} />
                <span>Desktop</span>
              </button>
              <span
                style={monoStyle}
                className="px-2.5 py-0.5 bg-[#FAF8F3] text-[11px] font-medium text-[#1C1B18] truncate"
              >
                {APPS.find((a) => a.id === mobileApp)?.label}
              </span>
              <span className="w-10" />
            </div>
            <div className="flex-1 overflow-hidden select-text">
              {renderApp(mobileApp)}
            </div>
          </div>
        ) : (
          <div className="p-4 space-y-4">
            <div className="bg-[#F5E9AA] border border-[#1C1B18] shadow-[3px_3px_0px_rgba(28,27,24,0.16)] text-[#1C1B18]">
              <div className="px-3 py-1.5 bg-[#E9DA8C] border-b border-[#1C1B18]/35 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                <span style={monoStyle} className="text-[9.5px] uppercase tracking-wider text-[#5A5226]">
                  SERGIO SANCHEZ · MADRID
                </span>
                <span style={monoStyle} className="text-[9.5px] text-[#C24E27] font-semibold">
                  ■ OPEN TO ROLES
                </span>
              </div>
              <div className="p-4 space-y-2">
                <p className="text-sm font-semibold">
                  Network Operations &amp; AI Systems Engineer
                </p>
                <p className="text-xs leading-relaxed text-[#3C371C]">
                  Tap any application below to explore my dossier, self-hosted
                  AI systems, Cisco IOS background, or run live commands in the
                  Terminal.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {APPS.map((app) => {
                const Icon = app.Icon;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => {
                      playClick(760);
                      setMobileApp(app.id);
                    }}
                    className="p-4 bg-[#FAF8F3] border border-[#1C1B18] shadow-[3px_3px_0px_rgba(28,27,24,0.14)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex flex-col items-start gap-2.5 text-left transition-all cursor-pointer"
                  >
                    <Icon className="w-10 h-10" />
                    <div>
                      <div style={monoStyle} className="text-xs font-semibold text-[#1C1B18]">
                        {app.label}
                      </div>
                      <div className="text-[11px] text-[#6B675D]">
                        {app.title.split("—")[1]?.trim()}
                      </div>
                    </div>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={cycleWallpaper}
                className="p-4 bg-[#EFECE3] border border-[#1C1B18]/60 flex flex-col justify-between items-start text-left cursor-pointer"
              >
                <span style={monoStyle} className="text-[10px] uppercase tracking-wider text-[#757166]">
                  Surface
                </span>
                <div>
                  <div style={monoStyle} className="text-xs font-semibold text-[#1C1B18]">
                    {wallpaper.name}
                  </div>
                  <div className="text-[11px] text-[#6B675D]">
                    Tap to switch
                  </div>
                </div>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
