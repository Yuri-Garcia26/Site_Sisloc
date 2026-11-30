// Card do ERP na seção "Soluções integradas" (Home): a solução principal da Sisloc.
// Fica dentro de um invólucro com brilho laranja (borda em degradê girando + luz difusa) e o selo
// "Solução principal", para se destacar dos demais cards. Título, texto e botão usam as classes do site (sx-).
// O card é um <div> (e não um link inteiro); o link fica no botão do rodapé.
import { ArrowRight } from 'lucide-react';
import { ObraJourney } from './ObraJourney';
import styles from './ErpCard.module.css';

export function ErpCard({ href }: { href: string }) {
  return (
    <div className={`${styles.hero} rv`}>
      <span className={styles.badge}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/sisloc-simbolo.svg" width={14} height={17} alt="" aria-hidden="true" />
        Solução principal
      </span>

      <div className={`sx-card sx-b-erp ${styles.card}`} id="sx-erp">
        <div className="sx-body">
          <div className="sx-erp-head">
            <div>
              <span className="sx-tag">Sistema de Gestão · ERP</span>
              <h3>Tudo que você precisa para sua locação está aqui</h3>
            </div>
            <p>
              Na Sisloc, você tem um ERP especializado em gestão para locadoras. Não importa o
              tamanho da sua locadora: temos planos que se adaptam ao tamanho da sua empresa e
              crescem junto com você.
            </p>
          </div>
        </div>

        <ObraJourney />

        <div className="sx-foot">
          <a className="sx-cta" href={href}>
            Quero conhecer o Sisloc <ArrowRight size={16} aria-hidden />
          </a>
          <span className="sx-foot-note">
            <b>12 módulos</b> integrados, do orçamento à cobrança
          </span>
        </div>
      </div>
    </div>
  );
}
