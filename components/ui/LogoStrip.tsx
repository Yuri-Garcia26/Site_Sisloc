export function LogoStrip({ names }: { names: string[] }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-10 gap-y-4 text-xl font-bold text-muted">
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
