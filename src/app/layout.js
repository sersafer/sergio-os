import { IBM_Plex_Mono, IBM_Plex_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/providers/MotionProvider";
import { PROFILE, SITE_URL, SKILLS } from "@/data/portfolio";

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
  description:
    "Interactive desktop portfolio of Sergio Sanchez Fernandez — Telecommunications Engineering (URJC), Network Operations Engineer at Correos Telecom, and builder of self-hosted AI agent architectures and Spec-Driven software.",
  keywords: [
    "Sergio Sanchez Fernandez",
    "Network Operations Engineer",
    "Telecommunications Engineering",
    "Cisco IOS",
    "AI Agents",
    "System Engineering",
    "Spec-Driven Development",
    "Linux",
    "OR-Tools",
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
      "Interactive workstation portfolio — Network Operations at Correos Telecom, self-hosted AI agents on Linux ARM64, and Spec-Driven Development.",
    url: SITE_URL,
    siteName: `SergioOS — ${PROFILE.shortName}`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${PROFILE.shortName} — ${PROFILE.roleTitle}`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.shortName} | ${PROFILE.roleTitle}`,
    description:
      "Network Operations, System Engineering, and self-hosted AI agent architectures. Open to junior roles.",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  url: SITE_URL,
  image: `${SITE_URL}/profile.webp`,
  email: `mailto:${PROFILE.email}`,
  jobTitle: "Network Operations Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Correos Telecom S.A.",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Rey Juan Carlos University",
  },
  sameAs: [PROFILE.linkedin],
  knowsAbout: SKILLS,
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
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
