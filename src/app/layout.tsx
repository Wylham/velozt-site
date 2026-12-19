import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Sans, Sora } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/config/site";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

// Sora fica só nos títulos do blog.
const blog = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap", preload: false });
// Geist é a fonte do sistema: só nas telas da vitrine (classe .vitrine).
const app = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const hero = localFont({
  src: "../font/LeniaSans-SemiBold.ttf",
  weight: "600",
  preload: false,
  variable: "--font-lenia",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | Velozt" },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary", title: site.title, description: site.description },
  icons: {
    icon: { url: "/brand/icone4-velozt.svg", type: "image/svg+xml" },
    shortcut: "/brand/icone4-velozt.svg",
    apple: "/brand/icone4-velozt.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${blog.variable} ${body.variable} ${hero.variable} ${app.variable}`}>
      <body>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer year={new Date().getFullYear()} />
      </body>
    </html>
  );
}
