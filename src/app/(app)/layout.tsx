import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../styles/globals.css";
import { AccessibilityProvider } from "../components/layout/AccessibilityProvider";
import AccessibilityToolbar from "../components/layout/AccessibilityToolbar";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export const metadata: Metadata = {
  title: "NoHandsNETO | Dev, Streamer & Acessibilidade nos Games",
  description:
    "Portfólio de Neto (NoHandsNETO). Desenvolvimento de software acessível, lives jogando com controle ocular/sopro e advocacy pela inclusão de pessoas com deficiência na tecnologia e jogos.",
  keywords: [
    "NoHandsNETO",
    "Neto PcD",
    "Acessibilidade Web",
    "Acessibilidade Games",
    "Able Gamers Brasil",
    "QuebraDev",
    "Controle Ocular",
    "Sip-and-puff",
    "Next.js",
    "TypeScript",
    "Desenvolvedor PcD",
  ],
  authors: [{ name: "NoHandsNETO" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <AccessibilityProvider>
          {/* Skip link for keyboard users (WCAG 2.4.1 Skip Blocks) */}
          <a href="#main-content" className="skip-link">
            Pular para o conteúdo principal
          </a>

          {/* Accessibility toolbar at the absolute top */}
          <AccessibilityToolbar />

          {/* Header navigation bar */}
          <Header />

          {/* Main content body with programmatic accessibility focus index */}
          <main id="main-content" tabIndex={-1} style={{ outline: "none", display: "flex", flexDirection: "column", flex: 1 }}>
            {children}
          </main>

          {/* Footer */}
          <Footer />
        </AccessibilityProvider>
      </body>
    </html>
  );
}
