// Faixas infinitas de categorias de equipamentos (decorativas; o texto acessível está no rótulo).
const CATS = [
  'Plataformas elevatórias',
  'Andaimes',
  'Escavadeiras',
  'Geradores',
  'Compactadores',
  'Containers',
  'Gruas e guindastes',
  'Ferramentas elétricas',
  'Banheiros químicos',
  'Formas para concreto',
  'Escoramentos',
  'Retroescavadeiras',
  'Empilhadeiras',
  'Caminhões',
  'Rolos compactadores',
  'Betoneiras',
  'Torres de iluminação',
  'Compressores',
  'Motoniveladoras',
  'Pás carregadeiras',
  'Mini carregadeiras',
  'Equipamentos médicos',
  'Bens móveis',
  'Veículos leves',
  'Bombas de concreto',
];

function Row({ items, rev }: { items: string[]; rev?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className={`marquee${rev ? ' rev' : ''}`} aria-hidden="true">
      <div className="track">
        {doubled.map((c, i) => (
          <span className="cat" key={i}>
            <i />
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function CategoryMarquee() {
  return (
    <section className="marquee-sec" aria-label="Categorias de equipamentos atendidas">
      <span className="tag-illus">Mais de 25 categorias de equipamentos</span>
      <Row items={CATS.slice(0, 13)} />
      <Row items={[...CATS.slice(12), ...CATS.slice(0, 2)]} rev />
    </section>
  );
}
