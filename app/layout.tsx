import type { Metadata } from "next";
import { Instrument_Serif, Readex_Pro } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { dictionary as t } from "@/data/i18n";
import { getTheme } from "@/lib/preferences";

// Body text.
const readex = Readex_Pro({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-readex",
  display: "swap",
});

// Editorial serif headings.
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL("https://samar-portfolio-mu.vercel.app"),
    title: {
      default: `${t.name} — ${t.title}`,
      template: `%s — ${t.name}`,
    },
    description: t.metaDescription,
    keywords: [
      "Samar Alqahtani",
      "Software Engineer",
      "iOS Developer",
      "React Native Developer",
      "UI/UX Designer",
      "Saudi Arabia",
      "SwiftUI",
    ],
    openGraph: {
      title: `${t.name} — ${t.title}`,
      description: t.metaDescription,
      type: "website",
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const theme = getTheme();

  // The homepage sets data-motion on <html> before hydration.
  return (
    <html
      lang="en"
      data-theme={theme}
      className={`${readex.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-charcoal font-sans antialiased">
        <Navbar theme={theme} />
        <main>{children}</main>
        <Footer />
         <Analytics />
      </body>
    </html>
  );
}
