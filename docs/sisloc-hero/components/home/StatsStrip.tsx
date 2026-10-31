// Faixa de números logo abaixo do hero (texto idêntico ao site atual).
const STATS = [
  { value: "1600", text: "Locadoras que usam o melhor sistema de gestão do Brasil." },
  { value: "8000", text: "Usuários que realizam as tarefas de forma fácil e eficiente" },
  { value: "390", text: "Funções que facilitam o dia a dia dos profissionais de locação" },
  { value: "35", text: "Anos de experiência em gestão para locadoras de equipamentos" },
];

export default function StatsStrip() {
  return (
    <section className="sl-stats" aria-label="Números da Sisloc">
      <div className="sl-wrap">
        <ul>
          {STATS.map((s) => (
            <li key={s.value}>
              <strong>
                {s.value}
                <span>+</span>
              </strong>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
