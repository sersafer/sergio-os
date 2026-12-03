import { IBM_Plex_Mono, IBM_Plex_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import {
  CERTIFICATIONS,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  SITE_URL,
  SKILLS,
} from "@/data/portfolio";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-os-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-os-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-os-serif",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${PROFILE.name} | ${PROFILE.roleTitle}`,
  description: PROFILE.summary,
  keywords: [
    "Sergio Sánchez Fernández",
    "Sergio Sanchez Fernandez",
    "Network Operations Engineer",
    "Telecommunications Engineering",
    "Network Infrastructure",
    "AI Agents",
    "System Engineering",
    "Spec-Driven Development",
    "Linux ARM64",
    "Google OR-Tools CP-SAT",
    "Three.js",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.linkedin }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%231c1b18'/><rect x='8' y='8' width='84' height='84' fill='%23faf8f3'/><text x='27' y='74' font-family='sans-serif' font-size='64' font-weight='700' fill='%231c1b18'>S</text><rect x='68' y='62' width='14' height='14' fill='%23c24e27'/></svg>",
  },
  openGraph: {
    title: `${PROFILE.shortName} | ${PROFILE.roleTitle}`,
    description:
      "Interactive archival workstation portfolio — Network Operations at Correos Telecom, self-hosted AI agents on Linux ARM64, OR-Tools CP-SAT, and Spec-Driven Development.",
    url: SITE_URL,
    siteName: `SergioOS — ${PROFILE.shortName}`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SergioOS — Archival desktop portfolio of Sergio Sánchez Fernández (Network Operations & Deterministic AI Systems)",
      },
    ],
    locale: "en_US",
    alternateLocale: ["es_ES"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.shortName} | ${PROFILE.roleTitle}`,
    description:
      "Network Operations, System Engineering, and self-hosted deterministic AI architectures. Open to work.",
    images: [
      {
        url: "/og-image.png",
        alt: "SergioOS — Archival desktop portfolio of Sergio Sánchez Fernández (Network Operations & Deterministic AI Systems)",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: `${PROFILE.name} | ${PROFILE.roleTitle}`,
      inLanguage: ["en", "es"],
      dateModified: "2026-12-03",
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE.name,
      url: SITE_URL,
      image: `${SITE_URL}/profile.webp`,
      email: `mailto:${PROFILE.email}`,
      jobTitle: PROFILE.roleTitle,
      description: PROFILE.summary,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Madrid",
        addressCountry: "ES",
      },
      worksFor: {
        "@type": "Organization",
        name: "Correos Telecom, S.A.",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Rey Juan Carlos University",
      },
      knowsLanguage: LANGUAGES.map((l) => l.name),
      hasCredential: CERTIFICATIONS.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: `${c.title} — ${c.grade}`,
        identifier: c.reference,
        credentialCategory: "certificate",
      })),
      sameAs: [PROFILE.linkedin, PROFILE.github].filter(Boolean),
      knowsAbout: SKILLS,
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#projects`,
      name: "Selected Engineering Systems",
      itemListElement: PROJECTS.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": p.demo ? "SoftwareApplication" : "CreativeWork",
          identifier: p.code,
          name: p.name,
          description: p.description,
          keywords: p.tags.join(", "),
          ...(p.demo
            ? { url: p.demo, applicationCategory: "WebApplication" }
            : {}),
          ...(p.github ? { codeRepository: p.github } : {}),
          author: { "@id": `${SITE_URL}/#person` },
        },
      })),
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} ${instrumentSerif.variable} bg-[#DDDAD0] text-[#1C1B18] selection:bg-[#1C1B18] selection:text-[#FAF8F3]`}
    >
      <body className="min-h-screen relative antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
