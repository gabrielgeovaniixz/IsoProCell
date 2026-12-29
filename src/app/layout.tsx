import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Overpass, Overpass_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const display = Overpass({ subsets: ["latin"], variable: "--font-display" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans" });
const mono = Overpass_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "IsoProCell | Conserto de celular no local em Sobradinho e Planaltina, DF",
  description: "Troca de tela, bateria, conector, limpeza e sistema feitos onde você está. Carro equipado em Sobradinho e Planaltina, com orçamento antes da visita.",
  openGraph: { type: "website", locale: "pt_BR", siteName: "IsoProCell", title: "A oficina estaciona na sua porta", description: "Assistência de celular móvel em Sobradinho e Planaltina, DF." },
};
export const viewport: Viewport = { themeColor: "#edf1fa" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <noscript><style>{`[data-reveal]{transform:none!important;opacity:1!important}`}</style></noscript>
        {children}
      </body>
    </html>
  );
}
