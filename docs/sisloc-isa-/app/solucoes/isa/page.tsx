import type { Metadata } from "next";
import IsaHero from "@/components/isa/IsaHero";
import IntegrationStrip from "@/components/isa/IntegrationStrip";
import IsaFamily from "@/components/isa/IsaFamily";
import IsaAvisa from "@/components/isa/IsaAvisa";
import RoutineSection from "@/components/isa/RoutineSection";
import IsaDemo from "@/components/isa/IsaDemo";
import HowItWorks from "@/components/isa/HowItWorks";
import Advantages from "@/components/isa/Advantages";
import IsaContact from "@/components/isa/IsaContact";
import HomeEffects from "@/components/home/HomeEffects";
import IsaEffects from "@/components/isa/IsaEffects";
import "@/styles/sisloc-isa.css";

// Metadados sugeridos no documento de pré-requisitos (seção da ISA). Confirmar com o SEO.
const TITLE = "ISA: A 1ª Inteligência Artificial para Locadoras | Sisloc";
const DESCRIPTION = "Revolucione a sua rotina comercial com a ISA. A inteligência artificial da Sisloc que automatiza vendas e otimiza processos na sua locadora.";
const URL = "https://sisloc.com/solucoes/isa/";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: "website", images: ["/isa/isa-vendas.webp"] },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "ISA — Inteligência Artificial da Sisloc",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Artificial Intelligence",
    operatingSystem: "WhatsApp (Android, iOS, Web)",
    description: DESCRIPTION,
    url: URL,
    publisher: { "@type": "Organization", name: "Sisloc Softwares", url: "https://sisloc.com/" },
    featureList: ["ISA Assistente de Vendas", "ISA Analista de Dados", "ISA AVISA: alertas proativos (exclusivo para usuários da ISA Analista de Dados)", "Visão 360º do cliente", "Prospecção por geolocalização (raio de até 10 km)", "Visão computacional: foto vira cadastro", "Propostas em PDF pelo WhatsApp", "Integração com Sisloc ERP e CRM Força de Vendas"],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: "https://sisloc.com/" },
      { "@type": "ListItem", position: 2, name: "Soluções", item: "https://sisloc.com/solucoes/" },
      { "@type": "ListItem", position: 3, name: "ISA", item: URL },
    ],
  },
];

export default function IsaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <IsaHero />
      <IntegrationStrip />
      <IsaFamily />
      <RoutineSection />
      <IsaDemo />
      <IsaAvisa />
      <HowItWorks />
      <Advantages />
      <IsaContact />
      <HomeEffects />
      <IsaEffects />
    </>
  );
}
