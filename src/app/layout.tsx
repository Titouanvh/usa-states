import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Ticker } from '@/components/ui/ticker';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ExpatMap — Cartographie des USA",
  description: "Analyse comparative des 50 États : fiscalité, ingénierie, libertés.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geistMono.variable} h-full antialiased`}>
      <head>
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
      </head>
      <body className="min-h-full font-mono text-[13px] leading-relaxed">
        <nav className="sticky top-0 z-50 border-b border-[#1a1a1a] bg-[#050505]">
          <div className="container-main flex h-10 items-center justify-between">
            <div className="flex items-center gap-6">
              <Link href="/" className="text-sm font-bold text-[#2979ff] tracking-wide">EXPATMAP</Link>
              <div className="flex items-center gap-4 text-xs text-[#ccc]">
                <Link href="/" className="hover:text-[#ddd] transition-colors">Accueil</Link>
                <Link href="/compare" className="hover:text-[#ddd] transition-colors">Comparer</Link>
                <Link href="/engineering" className="hover:text-[#ddd] transition-colors">Ingénierie</Link>
                <Link href="/ranking" className="hover:text-[#ddd] transition-colors">Classement</Link>
              </div>
            </div>
            <div className="text-xs text-[#888] font-mono">
              {new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()}
            </div>
          </div>
        </nav>
        <Ticker />
        <main className="flex-1 container-main py-6">
          {children}
        </main>
        <footer className="border-t border-[#1a1a1a] py-3 text-center text-xs text-[#888] font-mono">
          EXPATMAP · BLS OEWS 2024 · TAX FOUNDATION · PEW RESEARCH · EIA · AAA
        </footer>
      </body>
    </html>
  );
}
