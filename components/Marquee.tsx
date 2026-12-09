const words = ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'Prisma', 'GraphQL', 'Bun'];

export default function Marquee() {
  const row = (
    <ul className="marquee-row" aria-hidden="true">
      {words.map((w) => (
        <li key={w}>{w}<span>/</span></li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" role="presentation">
      <div className="marquee-track">{row}{row}</div>
    </div>
  );
}
