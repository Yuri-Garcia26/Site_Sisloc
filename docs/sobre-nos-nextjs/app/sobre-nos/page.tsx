import type { Metadata } from "next";
import { SobreNos } from "@/components/sobre-nos/SobreNos";

export const metadata: Metadata = {
  title: "Sobre Nós | Sisloc",
  description:
    "Desde 1991 a Sisloc lidera a gestão para locadoras no Brasil. Conheça nossa história, missão, visão e valores.",
  alternates: { canonical: "/sobre-nos/" },
  openGraph: {
    title: "Sobre Nós | Sisloc",
    description: "Desde 1991 a Sisloc lidera a gestão para locadoras no Brasil.",
    images: ["/sobre-nos/img/aereo-time.jpg"],
  },
};

export default function Page() {
  return <SobreNos />;
}
