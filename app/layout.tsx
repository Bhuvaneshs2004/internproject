import type { Metadata } from "next";
import localFont from "next/font/local";
import { SITE } from "@/lib/constants";
import "./globals.css";

// Variable fonts loaded locally via next/font/local so the build has
// no runtime dependency on Google Fonts' servers. Both are open-source
// (OFL) and self-hosted under /public/fonts.
const bricolage = localFont({
  src: "../public/fonts/BricolageGrotesque-Variable.ttf",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

const instrumentSans = localFont({
  src: "../public/fonts/InstrumentSans-Variable.ttf",
  variable: "--font-instrument",
  weight: "400 700",
  display: "swap",
});

const siteUrl = "https://fieldstudio.co";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE.name} — Design & Engineering Studio`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.tagline,
  keywords: [
    "design studio",
    "web development agency",
    "product design",
    "Next.js development",
    "brand identity",
  ],
  authors: [{ name: SITE.legalName }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${SITE.name} — Design & Engineering Studio`,
    description: SITE.tagline,
    siteName: SITE.name,
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: `${SITE.name} — Design & Engineering Studio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Design & Engineering Studio`,
    description: SITE.tagline,
    images: ["/images/og-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrumentSans.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
