export function TagList({ items }: { items: readonly string[] }) {
  if (items.length === 0) return null;

  return (
    <ul className="tag-list" role="list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
