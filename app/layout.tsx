import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://www.deandev10.info";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dean Ball (DeanDev10) | Product Engineer & Technical Founder",
    template: "%s | Dean Ball (DeanDev10)",
  },
  description:
    "UK-based product engineer and founder of Dev10 Studios, specialising in full-stack development, mobile apps, AI infrastructure, software architecture and technology research.",
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Dean Ball", url: SITE_URL }],
  creator: "Dean Ball",
  publisher: "Dean Ball",
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "DeanDev10",
    locale: "en_GB",
    title: "Dean Ball (DeanDev10) | Product Engineer & Technical Founder",
    description:
      "UK-based product engineer and founder of Dev10 Studios, specialising in full-stack development, mobile apps, AI infrastructure, software architecture and technology research.",
    images: [{ url: "/dean.png", alt: "Dean Ball (DeanDev10)" }],
  },
  twitter: {
    card: "summary",
    site: "@deandev10",
    creator: "@deandev10",
    title: "Dean Ball (DeanDev10) | Product Engineer & Technical Founder",
    description:
      "UK-based product engineer and founder of Dev10 Studios, specialising in full-stack development, mobile apps, AI infrastructure, software architecture and technology research.",
    images: ["/dean.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#0a0a0a",
};

// Machine-readable identity graph. Keep in step with visible site content:
// Dev10 Studios is described on /about and /ventures; profiles are linked
// from the homepage.
const identityGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#dean`,
      name: "Dean Ball",
      alternateName: ["DeanDev10", "Dev10"],
      url: SITE_URL,
      image: `${SITE_URL}/dean.png`,
      jobTitle: "Product Engineer",
      description:
        "UK-based multidisciplinary product engineer and technical founder. Founder of Dev10 Studios. Builds across full-stack web, native mobile, AI infrastructure, systems engineering, developer tooling, game development, blockchain infrastructure and privacy research.",
      address: { "@type": "PostalAddress", addressCountry: "GB" },
      worksFor: { "@id": `${SITE_URL}/#dev10-studios` },
      sameAs: [
        "https://x.com/deandev10",
        "https://github.com/DB0706",
        "https://www.youtube.com/@deandev10",
        "https://www.tiktok.com/@deandev10",
        "https://www.instagram.com/codewithdev10",
      ],
      knowsAbout: [
        "Product engineering",
        "Full-stack software engineering",
        "Web application development",
        "Native mobile application development",
        "AI and machine learning infrastructure",
        "Self-hosted AI models",
        "Systems engineering",
        "Cloud infrastructure",
        "Backend architecture",
        "Product architecture",
        "Game development",
        "Blockchain infrastructure",
        "Applied cryptography",
        "Privacy research",
        "Private information retrieval",
        "SDK and developer tooling",
        "Technical leadership",
        "Rapid MVP development",
      ],
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#dev10-studios`,
      name: "Dev10 Studios",
      url: SITE_URL,
      founder: { "@id": `${SITE_URL}/#dean` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "DeanDev10",
      description:
        "Portfolio and research site of Dean Ball (DeanDev10), UK-based product engineer and technical founder.",
      publisher: { "@id": `${SITE_URL}/#dean` },
      inLanguage: "en-GB",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(identityGraph) }}
        />
        {children}
      </body>
    </html>
  );
}
