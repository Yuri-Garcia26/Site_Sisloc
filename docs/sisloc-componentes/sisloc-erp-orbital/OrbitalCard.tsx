"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { MODULES, type ModuleId } from "./modules";
import { OrbitalCore } from "./OrbitalCore";
import styles from "./OrbitalCard.module.css";

export type StageProps = {
  active: ModuleId;
  /** Quando true o usuário está interagindo: o autoplay do palco deve parar. */
  paused: boolean;
  onActiveChange: (id: ModuleId) => void;
};

/** Tempo sem interação até o autoplay voltar. */
const RESUME_AFTER_MS = 6000;

export function OrbitalCard({
  eyebrow = "Sistema de gestão · ERP",
  title = "Tudo que você precisa para sua locação está aqui",
  lead = "Na Sisloc, você tem um ERP especializado em gestão para locadoras. Não importa o tamanho da sua locadora: temos planos que se adaptam ao tamanho da sua empresa e crescem junto com você.",
  ctaLabel = "Quero conhecer o Sisloc",
  ctaHref = "#",
}: {
  eyebrow?: string;
  title?: string;
  lead?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  const [active, setActive] = useState<ModuleId>("fiscal");
  const [paused, setPaused] = useState(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout>>();

  const pick = useCallback((id: ModuleId) => {
    setActive(id);
    setPaused(true);
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), RESUME_AFTER_MS);
  }, []);

  useEffect(() => () => clearTimeout(resumeTimer.current), []);

  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h3 className={styles.title}>{title}</h3>
        </div>
        <p className={styles.lead}>{lead}</p>
      </header>

      <div className={styles.modules} role="tablist" aria-label="Módulos do ERP">
        {MODULES.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active === id}
            className={styles.module}
            data-active={active === id || undefined}
            onMouseEnter={() => pick(id)}
            onFocus={() => pick(id)}
            onClick={() => pick(id)}
          >
            <Icon size={16} strokeWidth={1.75} aria-hidden />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className={styles.stage}>
        <OrbitalCore active={active} paused={paused} onActiveChange={setActive} />
      </div>

      <footer className={styles.footer}>
        <a className={styles.cta} href={ctaHref}>
          {ctaLabel} <ArrowRight size={16} aria-hidden />
        </a>
        <p className={styles.meta}>
          <strong>12 módulos</strong> integrados, do orçamento à cobrança
        </p>
      </footer>
    </article>
  );
}
