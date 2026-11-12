// Card do ERP na seção "Soluções integradas" (Home), a partir de docs/sisloc-erp-card.
// Título, texto e botão usam as classes do site (sx-); a faixa de módulos e a cena animada vêm do pacote.
// O card é um <div> (e não um link inteiro) porque a cena tem botões; o link fica no botão do rodapé.
import { ArrowRight } from 'lucide-react';
import { MODULES } from './modules';
import { ObraJourney } from './ObraJourney';
import styles from './ErpCard.module.css';

export function ErpCard({ href }: { href: string }) {
  return (
    <div className="sx-card sx-b-erp rv" id="sx-erp">
      <div className="sx-body">
        <div className="sx-erp-head">
          <div>
            <span className="sx-tag">Sistema de Gestão · ERP</span>
            <h3>Tudo que você precisa para sua locação está aqui</h3>
          </div>
          <p>
            Na Sisloc, você tem um ERP especializado em gestão para locadoras. Não importa o tamanho
            da sua locadora: temos planos que se adaptam ao tamanho da sua empresa e crescem junto
            com você.
          </p>
        </div>
      </div>

      {/* Faixa dos 12 módulos rolando em loop; a lista é duplicada para emendar sem corte. */}
      <div className={styles.strip} id="sx-mods">
        <ul className={styles.track} aria-label="Módulos do Sisloc ERP">
          {[...MODULES, ...MODULES].map(({ id, label, icon: Icon }, i) => (
            <li
              key={`${id}-${i}`}
              className={styles.module}
              aria-hidden={i >= MODULES.length || undefined}
            >
              <Icon size={14} strokeWidth={2} aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.stage}>
        <ObraJourney />
      </div>

      <div className="sx-foot">
        <a className="sx-cta" href={href}>
          Quero conhecer o Sisloc <ArrowRight size={16} aria-hidden />
        </a>
        <span className="sx-foot-note">
          <b>12 módulos</b> integrados, do orçamento à cobrança
        </span>
      </div>
    </div>
  );
}
