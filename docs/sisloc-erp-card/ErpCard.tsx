import { ArrowRight } from "lucide-react";
import { MODULES } from "./modules";
import { ObraJourney } from "./ObraJourney";
import styles from "./ErpCard.module.css";

export function ErpCard({ ctaHref = "#" }: { ctaHref?: string }) {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Sistema de gestão · ERP</p>
          <h3 className={styles.title}>Tudo que você precisa para sua locação está aqui</h3>
        </div>
        <p className={styles.lead}>
          Na Sisloc, você tem um ERP especializado em gestão para locadoras. Não importa o tamanho da
          sua locadora: temos planos que se adaptam ao tamanho da sua empresa e crescem junto com você.
        </p>
      </header>

      {/* Faixa compacta dos 12 módulos, rolando em loop; a lista é duplicada para emendar sem corte. */}
      <div className={styles.strip} aria-label="Módulos do ERP">
        <div className={styles.track}>
          {[...MODULES, ...MODULES].map(({ id, label, icon: Icon }, i) => (
            <span key={`${id}-${i}`} className={styles.module} aria-hidden={i >= MODULES.length || undefined}>
              <Icon size={13} strokeWidth={2} aria-hidden />
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.stage}>
        <ObraJourney />
      </div>

      <footer className={styles.footer}>
        <a className={styles.cta} href={ctaHref}>
          Quero conhecer o Sisloc <ArrowRight size={16} aria-hidden />
        </a>
        <p className={styles.meta}>
          <strong>12 módulos</strong> integrados, do orçamento à cobrança
        </p>
      </footer>
    </article>
  );
}
