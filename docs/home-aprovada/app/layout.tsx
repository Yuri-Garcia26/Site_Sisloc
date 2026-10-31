import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import IsaBar from "@/components/layout/IsaBar";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ScrollProgress from "@/components/layout/ScrollProgress";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import "@/styles/sisloc-home.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap", variable: "--font-jakarta" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://sisloc.com"),
};

export const viewport: Viewport = { themeColor: "#f26b1d", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${jakarta.variable} ${mono.variable}`}>
      <body>
        {/* GTM entra aqui (Fase 0 do prompt mestre): snippet no <head> e <noscript> logo após o <body>. */}
        <ScrollProgress />
        <IsaBar />
        <SiteHeader />
        <main id="top">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
