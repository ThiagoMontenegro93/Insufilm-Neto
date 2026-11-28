import type { Metadata, Viewport } from "next";
import { Saira, Montserrat, Kaushan_Script, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ConfigProvider } from "@/lib/store";
import { NavInferior, NavTopo, Rodape } from "@/components/layout/navegacao";
import { AplicarTema } from "@/components/layout/seletor-tema";
import { montarScriptTema } from "@/lib/temas";
import { CONFIG_PADRAO } from "@/lib/config";

const SCRIPT_TEMA = montarScriptTema(CONFIG_PADRAO.site.tema, CONFIG_PADRAO.site.seletorTema, CONFIG_PADRAO.versao);

const display = Saira({ subsets: ["latin"], style: ["normal", "italic"], axes: ["wdth"], variable: "--font-display", display: "swap" });
const corpo = Montserrat({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-corpo", display: "swap" });
const script = Kaushan_Script({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Aplik Films · Soluções em películas e envelopamento", template: "%s · Aplik Films" },
  description: "Proteção, segurança, privacidade e estilo. Insulfilm automotivo, residencial e comercial, películas de segurança, proteção solar, envelopamento automotivo, de superfícies e de geladeiras, com atendimento a domicílio no Rio de Janeiro. WhatsApp (21) 99017-9141.",
};

export const viewport: Viewport = {
  themeColor: "#f6f7f9",
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-tema={CONFIG_PADRAO.site.tema} suppressHydrationWarning className={`${display.variable} ${corpo.variable} ${script.variable} ${mono.variable}`}>
      <head>
        {/* aplica o tema escolhido antes da primeira pintura */}
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA }} />
      </head>
      <body className="min-h-dvh font-sans">
        <ConfigProvider>
          <AplicarTema />
          <NavTopo />
          <main>{children}</main>
          <Rodape />
          <NavInferior />
        </ConfigProvider>
      </body>
    </html>
  );
}
