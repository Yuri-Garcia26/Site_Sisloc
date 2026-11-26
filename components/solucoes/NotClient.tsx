// Faixa "Ainda não é cliente Sisloc?" do fim das páginas de produto (mesmo texto do site atual),
// levando para a página do ERP.
import { ArrowRight } from 'lucide-react';
import { ERP_PATH } from '@/content/navigation';
import s from './Solucoes.module.css';

export function NotClient({ label = 'Conheça o Sisloc' }: { label?: string }) {
  return (
    <section className={s.notClient} aria-labelledby="nao-cliente-title">
      <div className={`wrap ${s.notClientIn} rv`}>
        <span className={s.notClientMark} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logos/sisloc-simbolo.svg" width={34} height={40} alt="" aria-hidden="true" />
        </span>
        <div>
          <h2 id="nao-cliente-title">Ainda não é cliente Sisloc?</h2>
          <p>Sisloc ERP é o sistema #1 para Gestão de Locadoras.</p>
        </div>
        <a className="btn btn-primary" href={ERP_PATH}>
          {label} <ArrowRight size={16} aria-hidden />
        </a>
      </div>
    </section>
  );
}
