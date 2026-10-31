import type { Metadata } from "next";
import HomeHero from "@/components/home/HomeHero";
import StatsStrip from "@/components/home/StatsStrip";

// Metadados exatos da planilha de SEO (não alterar).
export const metadata: Metadata = {
  title: "Sisloc ERP | O software #1 para a gestão de locadoras",
  description:
    "O Sisloc ERP é o sistema líder no Brasil para a gestão completa de locadoras de equipamentos e bens móveis. Tecnologia, controle e resultados em um só lugar.",
  alternates: { canonical: "https://sisloc.com/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <StatsStrip />
      {/* Próximas seções da Home (Fase 1): solução completa, atendimento, depoimentos, mapa, FAQ, CTA final */}
    </>
  );
}
