type Testimonial = { quote: string; author: string; company: string };

export function TestimonialsCarousel({ items }: { items: Testimonial[] }) {
  return (
    <ul
      tabIndex={0}
      aria-label="Depoimentos de clientes"
      className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0"
    >
      {items.map((item) => (
        <li key={item.author} className="w-[85%] shrink-0 snap-center sm:w-[60%] lg:w-auto">
          <figure className="flex h-full flex-col rounded-card border border-line bg-white p-6 shadow-card">
            <blockquote className="flex-1 text-ink-soft">“{item.quote}”</blockquote>
            <figcaption className="mt-5">
              <span className="block font-bold">{item.author}</span>
              <span className="block text-muted">{item.company}</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
