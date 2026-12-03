"use client";

import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check, Copy, Download, Printer } from "lucide-react";
import { getPortfolioData, SITE_URL } from "@/data/portfolio";

const serifStyle = {
  fontFamily: "var(--font-os-serif), Georgia, serif",
};

const monoStyle = {
  fontFamily: "var(--font-os-mono), ui-monospace, monospace",
};

/* ============================================================================
   1. PrintableCVDossier — 1-Column ATS-Friendly Swiss Editorial A4 Sheet
      Strictly excludes phone number; renders projects.filter(p => p.includeInCv)
   ============================================================================ */
export function PrintableCVDossier({ data, isPrintRoot = false }) {
  const locale = data || getPortfolioData("en");
  const {
    profile,
    journey,
    projects,
    skillDomains,
    languages,
    certifications,
    engineeringStack,
    ui,
  } = locale;
  const t = ui.cv;
  const cvProjects = projects.filter((p) => p.includeInCv);
  const siteHost = SITE_URL.replace(/^https?:\/\//, "");
  const linkedinShort = profile.linkedin.replace(/^https?:\/\/(www\.)?/, "");

  return (
    <article
      data-cv-print-root={isPrintRoot ? "true" : undefined}
      aria-hidden={isPrintRoot ? "true" : undefined}
      className={
        isPrintRoot
          ? "hidden print:block bg-white text-[#1C1B18]"
          : "bg-[#FAF8F3] text-[#1C1B18] max-w-[740px] mx-auto border border-[#1C1B18]/25 p-6 sm:p-8 shadow-[3px_3px_0px_rgba(28,27,24,0.10)]"
      }
    >
      {/* Masthead */}
      <header className="pb-4 print:pb-3 border-b-2 border-[#1C1B18] space-y-1.5 print:space-y-1">
        <div
          style={serifStyle}
          className="text-[32px] sm:text-[36px] print:text-[23pt] leading-[1.05] text-[#1C1B18]"
        >
          {profile.name}
        </div>
        <div
          style={monoStyle}
          className="text-[10.5px] print:text-[8.8pt] uppercase tracking-[0.12em] text-[#C24E27] font-semibold"
        >
          {profile.roleTitle}
        </div>
        <div
          style={monoStyle}
          className="text-[10.5px] print:text-[8.4pt] text-[#45423B] flex flex-wrap gap-x-2 gap-y-0.5 pt-1 print:pt-0.5"
        >
          <span>{profile.location}</span>
          <span>·</span>
          <a href={`mailto:${profile.email}`} className="underline underline-offset-2">
            {profile.email}
          </a>
          <span>·</span>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            {linkedinShort}
          </a>
          <span>·</span>
          <a
            href={SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            {siteHost}
          </a>
          {profile.github ? (
            <>
              <span>·</span>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
              >
                {profile.github.replace(/^https?:\/\/(www\.)?/, "")}
              </a>
            </>
          ) : null}
        </div>
      </header>

      {/* 01 // PROFILE */}
      <section className="pt-4 pb-3 print:pt-3 print:pb-2.5 border-b border-[#1C1B18]/20 space-y-1.5 print:space-y-1">
        <h3
          style={monoStyle}
          className="text-[10px] print:text-[8.4pt] uppercase tracking-[0.14em] text-[#C24E27] font-semibold"
        >
          {t.sections.profile}
        </h3>
        <p className="text-[12.5px] print:text-[9.2pt] leading-[1.58] print:leading-[1.46] text-[#2C2A26]">
          {profile.summary}
        </p>
        <p className="text-[11.5px] print:text-[8.8pt] italic text-[#57544B]">
          &ldquo;{profile.philosophy}&rdquo;
        </p>
      </section>

      {/* 02 // EXPERIENCE & EDUCATION */}
      <section className="pt-4 pb-3 print:pt-3 print:pb-2.5 border-b border-[#1C1B18]/20 space-y-3 print:space-y-2.5">
        <h3
          style={monoStyle}
          className="text-[10px] print:text-[8.4pt] uppercase tracking-[0.14em] text-[#C24E27] font-semibold"
        >
          {t.sections.experience}
        </h3>
        <div className="space-y-3.5 print:space-y-2.5">
          {journey.map((entry) => (
            <div key={entry.title} className="cv-entry-block space-y-1 print:space-y-0.5">
              <div className="flex flex-wrap print:flex-nowrap items-baseline justify-between gap-2">
                <div className="text-[13.5px] print:text-[9.8pt] font-semibold text-[#1C1B18]">
                  {entry.title} —{" "}
                  <span className="font-normal italic text-[#45423B]">
                    {entry.subtitle}
                  </span>
                </div>
                <div
                  style={monoStyle}
                  className="text-[10px] print:text-[8pt] text-[#57544B] shrink-0 whitespace-nowrap"
                >
                  {entry.date} · {entry.location}
                </div>
              </div>
              {entry.highlights?.length > 0 ? (
                <ul className="space-y-1 print:space-y-0.5 text-[11.5px] print:text-[8.8pt] leading-[1.5] print:leading-[1.42] text-[#2C2A26] pl-3">
                  {entry.highlights.map((bullet, idx) => (
                    <li key={idx} className="list-disc">
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[11.5px] print:text-[8.8pt] leading-[1.5] print:leading-[1.42] text-[#2C2A26]">
                  {entry.desc}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 03 // SELECTED ENGINEERING SYSTEMS (SYS-01..SYS-04, CityPom prioritized over ComprisTranquis) */}
      <section className="pt-4 pb-3 print:pt-3 print:pb-2.5 border-b border-[#1C1B18]/20 space-y-3 print:space-y-2">
        <h3
          style={monoStyle}
          className="text-[10px] print:text-[8.4pt] uppercase tracking-[0.14em] text-[#C24E27] font-semibold"
        >
          {t.sections.systems}
        </h3>
        <div className="space-y-3 print:space-y-2">
          {cvProjects.map((project) => (
            <div key={project.id} className="cv-entry-block space-y-1 print:space-y-0.5">
              <div className="flex flex-wrap print:flex-nowrap items-baseline justify-between gap-2">
                <div className="text-[13px] print:text-[9.6pt] font-semibold text-[#1C1B18]">
                  <span style={monoStyle} className="text-[10px] print:text-[8.5pt] text-[#C24E27] mr-1.5">
                    [{project.code}]
                  </span>
                  {project.name}
                </div>
                <span
                  style={monoStyle}
                  className="text-[10px] print:text-[7.8pt] text-[#57544B] shrink-0 whitespace-nowrap"
                >
                  {project.environment}
                </span>
              </div>
              <p className="text-[11.5px] print:text-[8.7pt] leading-[1.52] print:leading-[1.42] text-[#2C2A26]">
                {project.description}
              </p>
              <div
                style={monoStyle}
                className="text-[10px] print:text-[7.8pt] text-[#57544B] flex flex-wrap gap-x-2"
              >
                <span>{project.tags.join(" · ")}</span>
                {project.demo ? (
                  <>
                    <span>|</span>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1C1B18] underline underline-offset-2"
                    >
                      {t.liveLabel} {project.demo.replace(/^https?:\/\//, "")}
                    </a>
                  </>
                ) : (
                  <>
                    <span>|</span>
                    <span>{t.privateLabel}</span>
                  </>
                )}
                {project.github ? (
                  <>
                    <span>|</span>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1C1B18] underline underline-offset-2"
                    >
                      GitHub: {project.github.replace(/^https?:\/\//, "")}
                    </a>
                  </>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 04 // TECHNICAL DOMAINS (includes SKILL_DOMAINS[].summary) */}
      <section className="pt-4 pb-3 print:pt-3 print:pb-2.5 border-b border-[#1C1B18]/20 space-y-2.5 print:space-y-1.5">
        <h3
          style={monoStyle}
          className="text-[10px] print:text-[8.4pt] uppercase tracking-[0.14em] text-[#C24E27] font-semibold"
        >
          {t.sections.domains}
        </h3>
        <div className="space-y-2.5 print:space-y-1.5">
          {skillDomains.map((d) => (
            <div key={d.code} className="cv-entry-block space-y-0.5">
              <div className="text-[12px] print:text-[9.2pt] font-semibold text-[#1C1B18]">
                <span style={monoStyle} className="text-[10px] print:text-[8.2pt] text-[#C24E27] mr-1.5">
                  {d.code}
                </span>
                {d.title}
              </div>
              <p className="text-[11.5px] print:text-[8.5pt] leading-[1.48] print:leading-[1.38] text-[#3B3933]">
                {d.summary}
              </p>
              <div
                style={monoStyle}
                className="text-[10px] print:text-[7.8pt] text-[#57544B]"
              >
                {d.items.join(" · ")}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 05 // LANGUAGES, CERTIFICATION & TOOLCHAIN */}
      <section className="pt-4 print:pt-3 cv-entry-block space-y-2 print:space-y-1">
        <h3
          style={monoStyle}
          className="text-[10px] print:text-[8.4pt] uppercase tracking-[0.14em] text-[#C24E27] font-semibold"
        >
          {t.sections.credentials}
        </h3>
        <div className="text-[11.5px] print:text-[8.8pt] text-[#1C1B18] space-y-1 print:space-y-0.5">
          <div>
            {languages.map((l, idx) => (
              <span key={l.name}>
                {idx > 0 ? "  ·  " : ""}
                <strong>{l.name}:</strong> {l.level}
              </span>
            ))}
          </div>
          {certifications.map((cert) => (
            <div key={cert.reference} className="text-[#2C2A26]">
              <strong>{cert.title}</strong> — {cert.grade} ({cert.issued} ·{" "}
              {ui.experience.certRef} {cert.reference})
            </div>
          ))}
          <div
            style={monoStyle}
            className="pt-1 print:pt-0.5 text-[10px] print:text-[7.8pt] text-[#45423B] leading-relaxed"
          >
            {engineeringStack.join(" · ")}
          </div>
        </div>
      </section>
    </article>
  );
}

/* ============================================================================
   2. CVDocumentApp — Native CV.pdf Window in SergioOS
   ============================================================================ */
export function CVDocumentApp({ data, onPrint }) {
  const locale = data || getPortfolioData("en");
  const t = locale.ui.cv;
  const isEs = locale.lang === "es";

  const primaryPdfHref = isEs
    ? "/sergio-sanchez-cv-es.pdf"
    : "/sergio-sanchez-cv-en.pdf";
  const primaryPdfName = isEs
    ? "Sergio-Sanchez-Fernandez-CV-ES.pdf"
    : "Sergio-Sanchez-Fernandez-CV-EN.pdf";
  const secondaryPdfHref = isEs
    ? "/sergio-sanchez-cv-en.pdf"
    : "/sergio-sanchez-cv-es.pdf";
  const secondaryPdfName = isEs
    ? "Sergio-Sanchez-Fernandez-CV-EN.pdf"
    : "Sergio-Sanchez-Fernandez-CV-ES.pdf";

  return (
    <div className="h-full flex flex-col bg-[#EFECE3] text-[#1C1B18]">
      {/* Archival Print & Download Toolbar */}
      <div className="px-3.5 py-2 border-b border-[#1C1B18]/25 bg-[#EFECE3] flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (onPrint) onPrint();
              else if (typeof window !== "undefined") window.print();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1C1B18] text-[#FAF8F3] text-xs font-medium hover:bg-[#C24E27] transition-colors cursor-pointer"
          >
            <Printer size={13} />
            <span>{t.printA4}</span>
          </button>

          <a
            href={primaryPdfHref}
            download={primaryPdfName}
            style={monoStyle}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[#1C1B18] bg-[#FAF8F3] text-[#1C1B18] text-[10.5px] font-medium hover:bg-[#1C1B18] hover:text-[#FAF8F3] transition-colors"
          >
            <Download size={12} />
            <span>{isEs ? t.downloadEs : t.downloadEn}</span>
          </a>

          <a
            href={secondaryPdfHref}
            download={secondaryPdfName}
            style={monoStyle}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#1C1B18]/25 bg-[#FAF8F3] text-[#57544B] text-[10.5px] hover:border-[#1C1B18] hover:text-[#1C1B18] transition-colors"
          >
            <Download size={11} />
            <span>{isEs ? t.downloadEn : t.downloadEs}</span>
          </a>
        </div>

        <span
          style={monoStyle}
          className="text-[9.5px] uppercase tracking-wider text-[#6B675D]"
        >
          {t.atsHint}
        </span>
      </div>

      {/* Scrollable A4 Sheet Preview */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-5">
        <PrintableCVDossier data={locale} />
      </div>

      {/* Status Bar */}
      <div
        style={monoStyle}
        className="h-6 px-3 border-t border-[#1C1B18]/20 bg-[#EFECE3] flex items-center justify-between text-[10px] text-[#6B675D] shrink-0"
      >
        <span>
          {t.statusLeft} ({locale.lang.toUpperCase()})
        </span>
        <span className="hidden sm:inline">{t.statusRight}</span>
      </div>
    </div>
  );
}

/* ============================================================================
   3. QuickReaderView — 20-Second Executive Swiss Editorial Dossier (#reader)
   ============================================================================ */
export function QuickReaderView({
  data,
  active,
  onExitReader,
  onInspectProject,
  onOpenApp,
  onCopyEmail,
  copied,
  onPrint,
}) {
  const locale = data || getPortfolioData("en");
  const {
    profile,
    projects,
    journey,
    skillDomains,
    languages,
    certifications,
    engineeringStack,
    ui,
  } = locale;
  const t = ui.quickReader;
  const isEs = locale.lang === "es";
  const cvPdfHref = isEs
    ? "/sergio-sanchez-cv-es.pdf"
    : "/sergio-sanchez-cv-en.pdf";
  const cvPdfName = isEs
    ? "Sergio-Sanchez-Fernandez-CV-ES.pdf"
    : "Sergio-Sanchez-Fernandez-CV-EN.pdf";

  const HeadingTag = active ? "h1" : "h2";

  return (
    <div
      hidden={!active}
      aria-hidden={!active}
      className={
        active
          ? "h-[calc(100dvh-1.75rem)] overflow-y-auto select-text"
          : "hidden"
      }
    >
      {/* Sticky Editorial Control Sub-bar */}
      <div className="sticky top-0 z-30 h-10 px-3 sm:px-5 bg-[#EFECE3] border-b border-[#1C1B18] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onExitReader}
            style={monoStyle}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#1C1B18] text-[#FAF8F3] text-[10.5px] font-medium hover:bg-[#C24E27] transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft size={12} />
            <span>{t.returnBtn.replace(/^←\s*/, "")}</span>
          </button>
          <span
            style={monoStyle}
            className="hidden md:inline text-[10.5px] text-[#6B675D] truncate"
          >
            {t.path}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <a
            href={cvPdfHref}
            download={cvPdfName}
            style={monoStyle}
            className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#FAF8F3] border border-[#1C1B18] text-[10.5px] text-[#1C1B18] hover:bg-[#1C1B18] hover:text-[#FAF8F3] transition-colors"
          >
            <Download size={11} />
            <span className="hidden sm:inline">{t.downloadCv}</span>
            <span className="sm:hidden">CV</span>
          </a>
          <button
            type="button"
            onClick={onPrint}
            style={monoStyle}
            className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#FAF8F3] border border-[#1C1B18]/40 text-[10.5px] text-[#1C1B18] hover:border-[#1C1B18] transition-colors cursor-pointer"
          >
            <Printer size={11} />
            <span className="hidden sm:inline">{t.printA4}</span>
          </button>
          <button
            type="button"
            onClick={onCopyEmail}
            style={monoStyle}
            className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#FAF8F3] border border-[#1C1B18]/40 text-[10.5px] text-[#1C1B18] hover:border-[#1C1B18] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check size={11} className="text-[#C24E27]" />
                <span className="text-[#C24E27] hidden sm:inline">{t.copied}</span>
              </>
            ) : (
              <>
                <Copy size={11} />
                <span className="hidden sm:inline">{t.copyEmail}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Swiss Editorial Sheet Resting on Desktop Putty */}
      <main
        aria-label={ui.aria?.executiveDossier || "Sergio Sánchez Executive Dossier"}
        className="max-w-[820px] mx-auto my-5 sm:my-7 px-4 sm:px-0 pb-10"
      >
        <div className="bg-[#FAF8F3] border border-[#1C1B18] shadow-[5px_5px_0px_rgba(28,27,24,0.20)] px-5 sm:px-10 py-7 sm:py-9 space-y-8 text-[#1C1B18]">
          {/* 00 // EXECUTIVE HEADER */}
          <section className="space-y-5 pb-6 border-b-2 border-[#1C1B18]">
            <div
              style={monoStyle}
              className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] uppercase tracking-[0.12em] text-[#757166]"
            >
              <span>00 {"//"} {ui.readme.docHeader}</span>
              <span className="text-[#C24E27] font-semibold">
                ■ {profile.statusBadge} · {profile.location}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-start gap-5">
              <figure className="shrink-0 w-[88px] sm:w-[112px]">
                <div className="p-1 bg-white border border-[#1C1B18]/30 shadow-[2px_2px_0px_rgba(28,27,24,0.12)]">
                  <Image
                    src="/profile.webp"
                    alt={profile.shortName}
                    width={112}
                    height={148}
                    className="w-full aspect-[3/4] object-cover object-top"
                  />
                </div>
                <figcaption
                  style={monoStyle}
                  className="mt-1.5 text-[9px] uppercase tracking-wider text-[#757166] flex justify-between"
                >
                  <span>FIG.01</span>
                  <span>ES</span>
                </figcaption>
              </figure>

              <div className="flex-1 space-y-3">
                <HeadingTag
                  style={serifStyle}
                  className="text-3xl sm:text-[40px] leading-[1.04] tracking-[-0.02em] text-[#1C1B18]"
                >
                  {ui.readme.headlinePre}{" "}
                  <em className="italic text-[#C24E27]">
                    {ui.readme.headlineItalic}
                  </em>{" "}
                  {ui.readme.headlinePost}
                </HeadingTag>

                <p className="text-[13.5px] leading-[1.68] text-[#3B3933]">
                  {profile.summary}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href={cvPdfHref}
                    download={cvPdfName}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1C1B18] text-[#FAF8F3] text-xs font-medium hover:bg-[#C24E27] transition-colors"
                  >
                    <Download size={13} />
                    <span>{t.downloadCv}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenApp("cv")}
                    style={monoStyle}
                    className="px-3 py-2 border border-[#1C1B18] bg-[#EFECE3] text-[#1C1B18] text-[11px] hover:bg-[#1C1B18] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                  >
                    {t.openCvWindow}
                  </button>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={monoStyle}
                    className="inline-flex items-center gap-1 px-3 py-2 border border-[#1C1B18]/25 bg-[#FAF8F3] text-[#1C1B18] text-[11px] hover:border-[#1C1B18]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight size={12} />
                  </a>
                  {profile.github ? (
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={monoStyle}
                      className="inline-flex items-center gap-1 px-3 py-2 border border-[#1C1B18]/25 bg-[#FAF8F3] text-[#1C1B18] text-[11px] hover:border-[#1C1B18]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight size={12} />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>

            <dl className="pt-4 border-t border-[#1C1B18]/15 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {ui.readme.facts.map(([k, v]) => (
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
          </section>

          {/* 01 // SYSTEMS & ARCHITECTURE */}
          <section className="space-y-4">
            <h2
              style={monoStyle}
              className="text-[11px] uppercase tracking-[0.14em] text-[#C24E27] font-semibold"
            >
              {t.sections.systems}
            </h2>
            <div className="divide-y divide-[#1C1B18]/15 border-y border-[#1C1B18]/15">
              {projects.map((p) => (
                <article key={p.id} className="py-4 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span
                        style={monoStyle}
                        className="text-[10px] text-[#C24E27] mr-2"
                      >
                        {p.code} · {p.figure}
                      </span>
                      <h3
                        style={serifStyle}
                        className="inline text-2xl text-[#1C1B18]"
                      >
                        {p.name}
                      </h3>
                    </div>
                    <span
                      style={monoStyle}
                      className="text-[10px] uppercase text-[#6B675D]"
                    >
                      {p.environment}
                    </span>
                  </div>

                  <p className="text-[13px] leading-[1.65] text-[#3B3933]">
                    {p.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          style={monoStyle}
                          className="text-[10px] px-1.5 py-0.5 bg-[#EFECE3] border border-[#1C1B18]/15 text-[#2C2A26]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {p.demo && (
                        <a
                          href={p.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={monoStyle}
                          className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#C24E27] text-[#FAF8F3] text-[10.5px] hover:bg-[#1C1B18] transition-colors"
                        >
                          <span>{ui.systems.openLive}</span>
                          <ArrowUpRight size={11} />
                        </a>
                      )}
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={monoStyle}
                          className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#1C1B18] bg-[#FAF8F3] text-[#1C1B18] text-[10.5px] hover:bg-[#1C1B18] hover:text-[#FAF8F3] transition-colors"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight size={11} />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onInspectProject(p.id, "architecture")}
                        style={monoStyle}
                        className="px-2.5 py-1 border border-[#1C1B18] bg-[#FAF8F3] text-[#1C1B18] text-[10.5px] hover:bg-[#1C1B18] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                      >
                        {t.inspectInFinder}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 02 // EXPERIENCE & EDUCATION */}
          <section className="space-y-4">
            <h2
              style={monoStyle}
              className="text-[11px] uppercase tracking-[0.14em] text-[#C24E27] font-semibold"
            >
              {t.sections.experience}
            </h2>
            <div className="divide-y divide-[#1C1B18]/15 border-y border-[#1C1B18]/15">
              {journey.map((entry) => (
                <article key={entry.title} className="py-4 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-semibold text-[#1C1B18]">
                        {entry.title}
                      </h3>
                      {entry.active && (
                        <span
                          style={monoStyle}
                          className="text-[9.5px] uppercase tracking-wider px-1.5 py-0.5 bg-[#C24E27] text-[#FAF8F3]"
                        >
                          {ui.experience.activeBadge}
                        </span>
                      )}
                    </div>
                    <span style={monoStyle} className="text-[11px] text-[#757166]">
                      {entry.date} · {entry.location}
                    </span>
                  </div>
                  <div
                    style={serifStyle}
                    className="italic text-lg text-[#C24E27]"
                  >
                    {entry.subtitle}
                  </div>
                  <p className="text-[13px] leading-[1.65] text-[#45423B]">
                    {entry.desc}
                  </p>
                  {entry.highlights?.length > 0 && (
                    <ul className="space-y-1 text-[12.5px] leading-[1.56] text-[#3B3933]">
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
                  {entry.type === "education" && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => onOpenApp("thesis")}
                        style={monoStyle}
                        className="text-[11px] text-[#1C1B18] hover:text-[#C24E27] underline underline-offset-4 cursor-pointer"
                      >
                        {t.inspectThesis}
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          {/* 03 // TECHNICAL DOMAINS & CREDENTIALS */}
          <section className="space-y-4">
            <h2
              style={monoStyle}
              className="text-[11px] uppercase tracking-[0.14em] text-[#C24E27] font-semibold"
            >
              {t.sections.domains}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {skillDomains.map((d) => (
                <div
                  key={d.code}
                  className="p-3.5 bg-[#F3F0E7] border border-[#1C1B18]/20 space-y-2"
                >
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
                  <p className="text-[11.5px] leading-[1.55] text-[#57544B] pb-2 border-b border-[#1C1B18]/10">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-3.5 border border-[#1C1B18]/20 bg-[#FAF8F3] space-y-2">
                <div
                  style={monoStyle}
                  className="text-[10px] uppercase tracking-wider text-[#757166]"
                >
                  {ui.experience.languagesHeading}
                </div>
                <div className="space-y-1 text-xs">
                  {languages.map((l) => (
                    <div key={l.name} className="flex justify-between gap-2">
                      <span className="font-semibold">{l.name}</span>
                      <span style={monoStyle} className="text-[11px] text-[#57544B]">
                        {l.level}
                      </span>
                    </div>
                  ))}
                </div>
                {certifications.map((cert) => (
                  <div
                    key={cert.reference}
                    className="pt-2 border-t border-[#1C1B18]/15 text-xs"
                  >
                    <div className="font-semibold">{cert.title}</div>
                    <div
                      style={monoStyle}
                      className="text-[10px] text-[#C24E27] mt-0.5"
                    >
                      {cert.grade} · {cert.issued} · {ui.experience.certRef}{" "}
                      {cert.reference}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3.5 border border-[#1C1B18]/20 bg-[#FAF8F3] space-y-2">
                <div
                  style={monoStyle}
                  className="text-[10px] uppercase tracking-wider text-[#757166]"
                >
                  {ui.experience.stackHeading}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {engineeringStack.map((item) => (
                    <span
                      key={item}
                      style={monoStyle}
                      className="text-[10px] px-1.5 py-0.5 bg-[#EFECE3] border border-[#1C1B18]/15"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 04 // DIRECT DISPATCH */}
          <section className="pt-5 border-t-2 border-[#1C1B18] space-y-3">
            <h2
              style={monoStyle}
              className="text-[11px] uppercase tracking-[0.14em] text-[#C24E27] font-semibold"
            >
              {t.sections.contact}
            </h2>
            <p className="text-[13px] leading-relaxed text-[#45423B]">
              {t.dispatchPrompt}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent(
                  profile.mailSubject
                )}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1C1B18] text-[#FAF8F3] text-xs font-medium hover:bg-[#C24E27] transition-colors"
              >
                <span>{profile.email}</span>
                <ArrowUpRight size={13} />
              </a>
              <button
                type="button"
                onClick={onCopyEmail}
                style={monoStyle}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#1C1B18]/30 bg-[#EFECE3] text-[11px] hover:border-[#1C1B18] cursor-pointer"
              >
                {copied ? <Check size={12} className="text-[#C24E27]" /> : <Copy size={12} />}
                <span>{copied ? t.copied : t.copyEmail}</span>
              </button>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={monoStyle}
                className="inline-flex items-center gap-1 px-3 py-2 border border-[#1C1B18]/30 bg-[#FAF8F3] text-[11px] hover:border-[#1C1B18]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={12} />
              </a>
              <button
                type="button"
                onClick={onExitReader}
                style={monoStyle}
                className="px-3 py-2 border border-[#C24E27] text-[#C24E27] text-[11px] hover:bg-[#C24E27] hover:text-[#FAF8F3] transition-colors cursor-pointer"
              >
                {t.exploreDesktop}
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
