import type { Metadata } from "next";
import { Barlow_Condensed, Barlow } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["700", "900"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Autoškola Kadlec — Třešť, Telč, Studená",
  description:
    "Autoškola Jan Kadlec v Třešti od roku 1991. Skupiny A, B, C, D, T a profesní průkazy. Tři střediska: Třešť, Telč, Studená.",
  keywords: "autoškola, Třešť, Telč, Studená, řidičský průkaz, skupina B, motocykly, profesní průkaz",
  openGraph: {
    title: "Autoškola Kadlec — Třešť, Telč, Studená",
    description: "Autoškola Jan Kadlec v Třešti od roku 1991. Skupiny A, B, C, D, T a profesní průkazy.",
    locale: "cs_CZ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="cs"
      className={`${barlowCondensed.variable} ${barlow.variable}`}
    >
      <body className="bg-bg-base text-text-primary font-barlow antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:bg-accent focus:text-bg-base focus:px-4 focus:py-2 focus:font-semibold focus:rounded"
        >
          Přeskočit na obsah
        </a>
        {children}
      </body>
    </html>
  );
}
