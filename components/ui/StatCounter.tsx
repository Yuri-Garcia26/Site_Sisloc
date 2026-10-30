export function StatCounter({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.value} className="flex flex-col-reverse border-l-2 border-brand-500 pl-5">
          <dt className="mt-1 text-ink-soft">{stat.label}</dt>
          <dd className="text-4xl font-extrabold tracking-tight">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
