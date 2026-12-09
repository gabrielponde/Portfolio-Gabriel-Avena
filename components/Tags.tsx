export default function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags mono" aria-label="Stack">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
