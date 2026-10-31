// Números (contam a partir do zero quando entram na tela — ver HomeEffects) e frase de destaque.
const STATS = [
  { to: 1600, text: 'Locadoras que usam o melhor sistema de gestão do Brasil.' },
  { to: 8000, text: 'Usuários que realizam as tarefas de forma fácil e eficiente' },
  { to: 390, text: 'Funções que facilitam o dia a dia dos profissionais de locação' },
  { to: 35, text: 'Anos de experiência em gestão para locadoras de equipamentos' },
];

export default function Stats() {
  return (
    <section className="stats" aria-label="Números da Sisloc">
      <div className="wrap">
        <ul>
          {STATS.map((s) => (
            <li key={s.to}>
              <strong>
                <span className="cnt" data-to={s.to}>
                  {s.to}
                </span>
                <span>+</span>
              </strong>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
        <p className="tagline rv">
          A <em>tranquilidade</em> que você precisa, com a expertise de{' '}
          <em>quem mais apoia e faz crescer</em> o mercado de locação
        </p>
      </div>
    </section>
  );
}
