'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { Check } from 'lucide-react';
import { MODULOS_FINANCEIROS, MODULOS_GERENCIAIS } from './data';
import { Tilt } from './fx';
import s from './ErpPage.module.css';

const TABS = [
  {
    id: 'modulos-financeiros',
    label: 'Financeiros e administrativos',
    modulos: MODULOS_FINANCEIROS,
  },
  { id: 'modulos-gerenciais', label: 'Gerenciais, vendas e serviços', modulos: MODULOS_GERENCIAIS },
];

/** Duas abas de módulos (as âncoras do menu abrem a aba certa) com cards 3D e brilho no cursor. */
export function ModuleTabs() {
  const [tab, setTab] = useState(0);

  useEffect(() => {
    const sync = () => {
      const i = TABS.findIndex((t) => `#${t.id}` === window.location.hash);
      if (i >= 0) setTab(i);
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  return (
    <>
      <div className={s.tabs} role="tablist" style={{ '--t': tab } as CSSProperties}>
        <span className={s.tabPill} aria-hidden />
        {TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === i}
            className={s.tab}
            onClick={() => setTab(i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div key={tab} className={s.mods} role="tabpanel">
        {TABS[tab].modulos.map(({ nome, icon: Icon, itens }, i) => (
          <Tilt key={nome} className={s.modWrap} style={{ '--i': i } as CSSProperties}>
            <article className={`card ${s.mod}`}>
              <span className={s.modIcon}>
                <Icon size={22} strokeWidth={1.75} aria-hidden />
              </span>
              <h3>{nome}</h3>
              <ul className={s.feats}>
                {itens.map((t) => (
                  <li key={t}>
                    <Check size={15} strokeWidth={3} aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
              <span className={s.moreNote}>E muito mais!</span>
            </article>
          </Tilt>
        ))}
      </div>
    </>
  );
}
