'use client';

// "Saiba mais" dos cursos da Sisloc Academy: abre uma janela com o que o curso ensina (mesmo conteúdo
// dos pop-ups do site antigo) e o botão para a inscrição na Academy.
// Usa o <dialog> do navegador: foco preso na janela, Esc fecha e o resto da página fica inativo.
// O conteúdo fica no HTML mesmo com a janela fechada (o Google lê os tópicos).
import { useRef } from 'react';
import { ArrowRight, Check, Clock, X } from 'lucide-react';
import s from './Solucoes.module.css';

type Props = {
  id: string;
  titulo: string;
  horas: string;
  topicos: string[];
  inscricao: string;
};

export function CursoSaibaMais({ id, titulo, horas, topicos, inscricao }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  const abrir = () => {
    ref.current?.showModal();
    document.documentElement.style.overflow = 'hidden';
  };
  const fechar = () => ref.current?.close();

  return (
    <>
      <button
        type="button"
        className={s.cursoMais}
        onClick={abrir}
        aria-haspopup="dialog"
        aria-controls={id}
      >
        Saiba mais <ArrowRight size={15} aria-hidden />
        <span className="sr-only"> sobre o curso {titulo}</span>
      </button>
      <dialog
        ref={ref}
        id={id}
        className={s.cursoDialog}
        aria-labelledby={`${id}-titulo`}
        onClose={() => {
          document.documentElement.style.overflow = '';
        }}
        // clique fora da caixa (no fundo escurecido) fecha
        onClick={(e) => e.target === e.currentTarget && fechar()}
      >
        <div className={s.cursoDialogBox}>
          <button type="button" className={s.cursoFechar} onClick={fechar} aria-label="Fechar">
            <X size={20} aria-hidden />
          </button>
          <span className={s.cursoDialogHoras}>
            <Clock size={14} aria-hidden /> {horas} de curso
          </span>
          <h3 id={`${id}-titulo`}>{titulo}</h3>
          <p className={s.cursoDialogSub}>Neste curso você aprenderá:</p>
          <ul>
            {topicos.map((t) => (
              <li key={t}>
                <Check size={18} strokeWidth={3} aria-hidden />
                {t}
              </li>
            ))}
          </ul>
          <a className="btn btn-primary" href={inscricao}>
            Solicitar inscrição <ArrowRight size={16} aria-hidden />
          </a>
        </div>
      </dialog>
    </>
  );
}
