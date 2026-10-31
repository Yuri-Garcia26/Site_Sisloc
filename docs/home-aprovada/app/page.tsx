import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import CategoryMarquee from "@/components/home/CategoryMarquee";
import Ecosystem from "@/components/home/Ecosystem";
import Solutions from "@/components/home/Solutions";
import GestaoCharts from "@/components/home/GestaoCharts";
import PhotoSplits from "@/components/home/PhotoSplits";
import BrazilMap from "@/components/home/BrazilMap";
import Testimonials from "@/components/home/Testimonials";
import Faq from "@/components/home/Faq";
import ContactCta from "@/components/home/ContactCta";
import HomeEffects from "@/components/home/HomeEffects";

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
      <Hero />
      <Stats />
      <CategoryMarquee />
      <Ecosystem />
      <Solutions />
      <GestaoCharts />
      <PhotoSplits />
      <BrazilMap />
      <Testimonials />
      <Faq />
      <ContactCta />
      <HomeEffects />
    </>
  );
}
