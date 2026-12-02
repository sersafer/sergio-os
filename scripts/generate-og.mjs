import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startStaticServer, withHeadlessPage } from "./lib/headless.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "out");
const PUBLIC_DIR = path.join(ROOT, "public");
const OUTPUT_FILE = path.join(PUBLIC_DIR, "og-image.png");
const MAX_BYTES = 250 * 1024;

function extractNextFontSetup() {
  const indexHtmlPath = path.join(OUT_DIR, "index.html");
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error("Missing out/index.html. Run `npm run build` first so self-hosted fonts exist in out/.");
  }
  const html = fs.readFileSync(indexHtmlPath, "utf8");
  const htmlClassMatch = html.match(/<html[^>]*class="([^"]+)"/);
  const cssLinks = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)].map(
    (m) => m[1]
  );
  return {
    htmlClasses: htmlClassMatch ? htmlClassMatch[1] : "",
    cssLinks,
  };
}

function buildOgHtml({ htmlClasses, cssLinks, profileDataUri }) {
  const linkTags = cssLinks
    .map((href) => `<link rel="stylesheet" href="${href}" />`)
    .join("\n    ");

  return `<!DOCTYPE html>
<html lang="en" class="${htmlClasses}">
  <head>
    <meta charset="utf-8" />
    ${linkTags}
    <style>
      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      html, body {
        width: 1200px;
        height: 630px;
        overflow: hidden;
        background-color: #DDDAD0;
        font-family: var(--font-os-sans), -apple-system, BlinkMacSystemFont, sans-serif;
        color: #1C1B18;
        -webkit-font-smoothing: antialiased;
      }
      .canvas {
        position: relative;
        width: 1200px;
        height: 630px;
        background-color: #DDDAD0;
        background-image: radial-gradient(rgba(28, 27, 24, 0.13) 1.5px, transparent 1.5px);
        background-size: 8px 8px;
      }
      .mono {
        font-family: var(--font-os-mono), ui-monospace, monospace;
      }
      .serif {
        font-family: var(--font-os-serif), Georgia, serif;
      }

      /* Layer 1: Desktop Icons Column (x: 1054..1130, y: 108..430) */
      .icons-col {
        position: absolute;
        left: 1054px;
        top: 108px;
        width: 78px;
        display: flex;
        flex-direction: column;
        gap: 16px;
        opacity: 0.88;
        z-index: 1;
      }
      .desk-icon {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
      }
      .desk-icon-label {
        font-size: 10px;
        line-height: 1.15;
        color: #1C1B18;
        background: rgba(250, 248, 243, 0.85);
        padding: 2px 5px;
        white-space: nowrap;
      }

      /* Layer 2: Terminal Peek (x: 690..1110, y: 454..566, strictly below ReadMe.md z-index) */
      .terminal-peek {
        position: absolute;
        left: 690px;
        top: 454px;
        width: 420px;
        height: 112px;
        background: #171614;
        border: 1.5px solid #1C1B18;
        box-shadow: 4px 4px 0px rgba(28, 27, 24, 0.18);
        z-index: 2;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        padding: 12px 16px 14px 16px;
        gap: 4px;
      }
      .term-line {
        font-size: 12px;
        line-height: 1.4;
        color: #C9C4B8;
        white-space: nowrap;
      }
      .term-prompt {
        color: #D97745;
      }
      .term-cmd {
        color: #FAF8F3;
      }

      /* Layer 3: Menubar (x: 64..1136, y: 56..90, h: 34px) */
      .menubar {
        position: absolute;
        left: 64px;
        top: 56px;
        width: 1072px;
        height: 34px;
        background: #FAF8F3;
        border: 1.5px solid #1C1B18;
        box-shadow: 3px 3px 0px rgba(28, 27, 24, 0.14);
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 14px;
        z-index: 3;
      }
      .menubar-left {
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .brand {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        font-size: 14px;
        font-weight: 600;
        color: #1C1B18;
        letter-spacing: -0.01em;
      }
      .menu-items {
        display: flex;
        align-items: center;
        gap: 14px;
        font-size: 13px;
        color: #57544B;
      }
      .menubar-right {
        display: flex;
        align-items: center;
        gap: 14px;
        font-size: 12px;
      }
      .status-pill {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        color: #C24E27;
        font-weight: 600;
        letter-spacing: 0.04em;
      }
      .status-dot {
        width: 8px;
        height: 8px;
        background: #C24E27;
        display: inline-block;
      }
      .location-tag {
        color: #1C1B18;
        font-weight: 500;
      }

      /* Layer 4: Protagonist Window ReadMe.md (x: 64..1026, y: 106..516, 962x410) */
      .readme-window {
        position: absolute;
        left: 64px;
        top: 106px;
        width: 962px;
        height: 410px;
        background: #FAF8F3;
        border: 2px solid #1C1B18;
        box-shadow: 8px 8px 0px rgba(28, 27, 24, 0.22);
        z-index: 4;
        display: flex;
        flex-direction: column;
      }
      .titlebar {
        height: 36px;
        padding: 0 12px;
        background-color: #F3F0E7;
        background-image: repeating-linear-gradient(
          to bottom,
          rgba(28, 27, 24, 0.22) 0px,
          rgba(28, 27, 24, 0.22) 1px,
          transparent 1px,
          transparent 4px
        );
        background-size: 100% 20px;
        background-position: center;
        background-repeat: no-repeat;
        border-bottom: 2px solid #1C1B18;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
      }
      .win-btn {
        width: 16px;
        height: 16px;
        background: #FAF8F3;
        border: 1.5px solid #1C1B18;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        line-height: 1;
        color: #1C1B18;
      }
      .win-btn-box {
        width: 8px;
        height: 8px;
        border: 1.5px solid #1C1B18;
      }
      .win-title {
        background: #FAF8F3;
        padding: 2px 16px;
        font-size: 13px;
        font-weight: 500;
        color: #1C1B18;
      }
      .win-body {
        flex: 1;
        padding: 28px 36px;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 32px;
      }
      .col-left {
        width: 620px;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .eyebrow {
        font-size: 13px;
        letter-spacing: 0.12em;
        color: #757166;
        text-transform: uppercase;
        margin-bottom: 12px;
      }
      .headline {
        font-size: 56px;
        line-height: 1.02;
        letter-spacing: -0.02em;
        color: #1C1B18;
        font-weight: 400;
        margin-bottom: 16px;
      }
      .headline em {
        font-style: italic;
        color: #C24E27;
      }
      .subtitle {
        font-size: 18px;
        line-height: 1.44;
        color: #45423B;
      }
      .cred-strip {
        border-top: 1px solid rgba(28, 27, 24, 0.22);
        padding-top: 14px;
        font-size: 12.5px;
        font-weight: 500;
        letter-spacing: 0.06em;
        color: #1C1B18;
      }
      .cred-dot {
        color: #C24E27;
        margin: 0 7px;
      }

      .col-right {
        width: 210px;
        flex-shrink: 0;
      }
      .portrait-frame {
        background: #FFFFFF;
        padding: 8px;
        border: 1.5px solid #1C1B18;
        box-shadow: 4px 4px 0px rgba(28, 27, 24, 0.14);
      }
      .portrait-img {
        display: block;
        width: 191px;
        height: 248px;
        object-fit: cover;
        object-position: top;
      }
      .portrait-cap {
        margin-top: 9px;
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        letter-spacing: 0.1em;
        color: #757166;
        text-transform: uppercase;
      }
    </style>
  </head>
  <body>
    <div class="canvas">
      <!-- Layer 1: Desktop Icons Column -->
      <div class="icons-col">
        <div class="desk-icon">
          <svg width="42" height="42" viewBox="0 0 44 44" fill="none">
            <path d="M11 7H29L36 14V40H11V7Z" fill="#1C1B18" fill-opacity="0.16" />
            <path d="M9 5H27L34 12V38H9V5Z" fill="#FAF8F3" stroke="#1C1B18" stroke-width="1.5" />
            <path d="M27 5V12H34" fill="#E6E2D6" stroke="#1C1B18" stroke-width="1.5" />
            <rect x="13" y="15" width="9" height="3" fill="#C24E27" />
            <line x1="13" y1="22" x2="30" y2="22" stroke="#1C1B18" stroke-width="1.3" />
            <line x1="13" y1="26" x2="28" y2="26" stroke="#1C1B18" stroke-width="1.3" stroke-opacity="0.65" />
            <line x1="13" y1="30" x2="25" y2="30" stroke="#1C1B18" stroke-width="1.3" stroke-opacity="0.65" />
          </svg>
          <span class="desk-icon-label mono">ReadMe.md</span>
        </div>

        <div class="desk-icon">
          <svg width="42" height="42" viewBox="0 0 44 44" fill="none">
            <path d="M6 12H18L21 15H40V38H6V12Z" fill="#1C1B18" fill-opacity="0.16" />
            <path d="M4 10H16L19 13H38V36H4V10Z" fill="#E4DFD2" stroke="#1C1B18" stroke-width="1.5" />
            <rect x="4" y="16" width="34" height="20" fill="#F5F2E9" stroke="#1C1B18" stroke-width="1.5" />
            <rect x="8" y="20" width="14" height="5" fill="#1C1B18" />
            <rect x="24" y="20" width="5" height="5" fill="#C24E27" />
            <line x1="8" y1="31" x2="34" y2="31" stroke="#1C1B18" stroke-width="1" stroke-opacity="0.28" />
          </svg>
          <span class="desk-icon-label mono">Systems</span>
        </div>

        <div class="desk-icon">
          <svg width="42" height="42" viewBox="0 0 44 44" fill="none">
            <rect x="6" y="8" width="34" height="30" fill="#1C1B18" fill-opacity="0.16" />
            <rect x="4" y="6" width="34" height="30" fill="#E8E4D9" stroke="#1C1B18" stroke-width="1.5" />
            <rect x="8" y="10" width="26" height="20" fill="#181816" stroke="#1C1B18" stroke-width="1.2" />
            <path d="M12 16L16 19.5L12 23" stroke="#E8E3D5" stroke-width="1.6" stroke-linecap="square" />
            <rect x="19" y="21.5" width="7" height="2.2" fill="#D97745" />
            <rect x="30" y="32.2" width="4" height="1.8" fill="#C24E27" />
          </svg>
          <span class="desk-icon-label mono">Terminal</span>
        </div>

        <div class="desk-icon">
          <svg width="42" height="42" viewBox="0 0 44 44" fill="none">
            <rect x="9" y="7" width="28" height="33" fill="#1C1B18" fill-opacity="0.16" />
            <rect x="7" y="5" width="28" height="33" fill="#FAF8F3" stroke="#1C1B18" stroke-width="1.5" />
            <rect x="7" y="5" width="6" height="33" fill="#2A2925" stroke="#1C1B18" stroke-width="1.5" />
            <rect x="17" y="11" width="14" height="4" fill="#E6E2D6" stroke="#1C1B18" stroke-width="1" />
            <line x1="17" y1="20" x2="31" y2="20" stroke="#1C1B18" stroke-width="1.2" />
            <line x1="17" y1="25" x2="29" y2="25" stroke="#1C1B18" stroke-width="1.2" stroke-opacity="0.65" />
            <circle cx="10" cy="22" r="1.1" fill="#C24E27" />
          </svg>
          <span class="desk-icon-label mono">Experience</span>
        </div>
      </div>

      <!-- Layer 2: Non-occluding Terminal Peek -->
      <div class="terminal-peek mono">
        <div class="term-line">
          <span class="term-prompt">sergio@arm64 ~ % </span>
          <span class="term-cmd">ping correos</span>
        </div>
        <div class="term-line">4 packets transmitted, 0.0% packet loss</div>
      </div>

      <!-- Layer 3: Menubar -->
      <div class="menubar">
        <div class="menubar-left">
          <span class="brand">
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <rect x="1.5" y="1.5" width="17" height="17" fill="#1C1B18" />
              <rect x="3.5" y="3.5" width="13" height="13" fill="#FAF8F3" />
              <path
                d="M12.8 6.8H8.4C7.6 6.8 7 7.3 7 8C7 8.8 7.6 9.2 8.6 9.4L11.2 9.9C12.4 10.1 13.1 10.8 13.1 11.9C13.1 13.1 12.1 13.8 10.7 13.8H6.9"
                stroke="#1C1B18"
                stroke-width="1.7"
                stroke-linecap="square"
              />
              <rect x="12.5" y="12.2" width="2.2" height="2.2" fill="#C24E27" />
            </svg>
            <span>SergioOS</span>
          </span>
          <div class="menu-items">
            <span>File</span>
            <span>View</span>
            <span>Apps</span>
          </div>
        </div>
        <div class="menubar-right mono">
          <span class="status-pill">
            <span class="status-dot"></span>
            <span>OPEN TO JUNIOR ROLES</span>
          </span>
          <span class="location-tag">MADRID · ES</span>
        </div>
      </div>

      <!-- Layer 4: Protagonist Window ReadMe.md -->
      <div class="readme-window">
        <div class="titlebar">
          <div class="win-btn">×</div>
          <div class="win-title mono">ReadMe.md — Dossier</div>
          <div class="win-btn"><span class="win-btn-box"></span></div>
        </div>
        <div class="win-body">
          <div class="col-left">
            <div>
              <div class="eyebrow mono">SERGIO_SANCHEZ // DOSSIER.MD</div>
              <h1 class="headline serif">
                Network Operations &amp;<br />
                <em>deterministic</em> AI systems.
              </h1>
              <p class="subtitle">
                Telecommunications Engineering (URJC) · NetOps at Correos Telecom ·
                Self-Hosted Agents &amp; Spec-Driven Dev.
              </p>
            </div>
            <div class="cred-strip mono">
              CISCO IOS<span class="cred-dot">·</span>LINUX ARM64<span class="cred-dot">·</span>OR-TOOLS CP-SAT<span class="cred-dot">·</span>SDD
            </div>
          </div>

          <div class="col-right">
            <div class="portrait-frame">
              <img class="portrait-img" src="${profileDataUri}" alt="Sergio Sánchez" />
            </div>
            <div class="portrait-cap mono">
              <span>FIG.01</span>
              <span>MADRID · ES</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </body>
</html>`;
}

async function main() {
  const profilePath = path.join(PUBLIC_DIR, "profile.webp");
  if (!fs.existsSync(profilePath)) {
    throw new Error("Missing public/profile.webp.");
  }

  const profileB64 = fs.readFileSync(profilePath).toString("base64");
  const profileDataUri = `data:image/webp;base64,${profileB64}`;
  const { htmlClasses, cssLinks } = extractNextFontSetup();
  const ogHtml = buildOgHtml({ htmlClasses, cssLinks, profileDataUri });

  const server = await startStaticServer(OUT_DIR, {
    "/__og_template.html": {
      contentType: "text/html; charset=utf-8",
      body: ogHtml,
    },
  });

  try {
    await withHeadlessPage(async (cdp) => {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: 1200,
        height: 630,
        deviceScaleFactor: 1,
        mobile: false,
      });

      const loadDone = cdp.waitForEvent("Page.loadEventFired");
      await cdp.send("Page.navigate", { url: `${server.url}/__og_template.html` });
      await loadDone;

      await cdp.evaluate(`
        (async () => {
          await document.fonts.ready;
          const img = document.querySelector("img");
          if (img && !img.complete) {
            await new Promise((r) => { img.onload = r; img.onerror = r; });
          }
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        })()
      `);

      const { data } = await cdp.send("Page.captureScreenshot", {
        format: "png",
        fromSurface: true,
        clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 },
      });

      const pngBuffer = Buffer.from(data, "base64");
      fs.writeFileSync(OUTPUT_FILE, pngBuffer);

      const kb = (pngBuffer.length / 1024).toFixed(1);
      console.log(
        `Generated ${path.relative(ROOT, OUTPUT_FILE)} (1200x630, ${kb} KB)`
      );
      if (pngBuffer.length >= MAX_BYTES) {
        console.warn(
          `WARNING: og-image.png (${kb} KB) exceeds target 250 KB budget!`
        );
      }
    });
  } finally {
    await server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
