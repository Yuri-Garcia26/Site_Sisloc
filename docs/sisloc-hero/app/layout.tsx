import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import IsaBar from "@/components/layout/IsaBar";
import SiteHeader from "@/components/layout/SiteHeader";
import "@/styles/sisloc-hero.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap", variable: "--font-jakarta" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://sisloc.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${jakarta.variable} ${mono.variable}`}>
      <body style={{ margin: 0, background: "#fff", color: "#1a1d26", fontFamily: "var(--sl-font)" }}>
        <IsaBar />
        <SiteHeader />
        <main>{children}</main>
      </body>
    </html>
  );
}
