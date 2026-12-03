import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startStaticServer, withHeadlessPage } from "./lib/headless.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "out");
const PUBLIC_DIR = path.join(ROOT, "public");

const TARGETS = [
  {
    lang: "en",
    expectedHeading: "01 // PROFILE",
    outputFile: path.join(PUBLIC_DIR, "sergio-sanchez-cv-en.pdf"),
  },
  {
    lang: "es",
    expectedHeading: "01 // PERFIL",
    outputFile: path.join(PUBLIC_DIR, "sergio-sanchez-cv-es.pdf"),
  },
];

async function main() {
  if (!fs.existsSync(path.join(OUT_DIR, "index.html"))) {
    throw new Error("Missing out/index.html. Run `npm run build` first.");
  }

  const server = await startStaticServer(OUT_DIR);

  try {
    await withHeadlessPage(async (cdp) => {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: 1280,
        height: 900,
        deviceScaleFactor: 1,
        mobile: false,
      });

      for (const target of TARGETS) {
        const pageUrl = `${server.url}/?lang=${target.lang}`;
        const loadDone = cdp.waitForEvent("Page.loadEventFired");
        await cdp.send("Page.navigate", { url: pageUrl });
        await loadDone;

        // Wait for React hydration, locale application, and self-hosted fonts
        const ready = await cdp.evaluate(`
          (async () => {
            await document.fonts.ready;
            const deadline = Date.now() + 8000;
            while (Date.now() < deadline) {
              const root = document.querySelector('[data-cv-print-root="true"]');
              const langOk = document.documentElement.lang === ${JSON.stringify(target.lang)};
              const textOk = root && root.textContent && root.textContent.includes(${JSON.stringify(target.expectedHeading)});
              if (langOk && textOk) {
                const text = root.textContent;
                const cityPomIdx = text.indexOf("CityPom");
                const groceryIdx = text.indexOf("Grocery Routing");
                return {
                  lang: document.documentElement.lang,
                  hasCityPom: cityPomIdx !== -1 && text.includes("citypom.vercel.app"),
                  cityPomBeforeGrocery:
                    cityPomIdx !== -1 && (groceryIdx === -1 || cityPomIdx < groceryIdx),
                  hasB0144981: text.includes("B0144981"),
                  hasPhone: /\\+34|(?<!\\d)[67]\\d{8}(?!\\d)/.test(text),
                };
              }
              await new Promise((r) => setTimeout(r, 50));
            }
            throw new Error("Timed out waiting for CV print root in lang=${target.lang}");
          })()
        `);

        if (!ready.hasCityPom) {
          throw new Error(`Invariant failed: CityPom (citypom.vercel.app) missing in ${target.lang} CV!`);
        }
        if (!ready.cityPomBeforeGrocery) {
          throw new Error(`Invariant failed: CityPom must appear before Grocery Routing PWA in ${target.lang} CV!`);
        }
        if (ready.hasPhone) {
          throw new Error(`Invariant failed: phone digits found in ${target.lang} CV!`);
        }
        if (!ready.hasB0144981) {
          throw new Error(`Invariant failed: Cambridge C1 ref B0144981 missing in ${target.lang} CV!`);
        }

        // Emulate print media and generate selectable A4 PDF using @page rules in globals.css
        await cdp.send("Emulation.setEmulatedMedia", { media: "print" });

        const { data } = await cdp.send("Page.printToPDF", {
          landscape: false,
          displayHeaderFooter: false,
          printBackground: true,
          preferCSSPageSize: true,
          scale: 1,
        });

        await cdp.send("Emulation.setEmulatedMedia", { media: "screen" });

        const pdfBuffer = Buffer.from(data, "base64");
        const pageCount = (pdfBuffer.toString("latin1").match(/\/Type\s*\/Page\b/g) || []).length;
        fs.writeFileSync(target.outputFile, pdfBuffer);
        console.log(
          `Generated ${path.relative(ROOT, target.outputFile)} (${(
            pdfBuffer.length / 1024
          ).toFixed(1)} KB, ${pageCount} pages) [lang=${ready.lang}, B0144981=${ready.hasB0144981}, CityPom=${ready.hasCityPom}, orderOk=${ready.cityPomBeforeGrocery}, phone=${ready.hasPhone}]`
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
