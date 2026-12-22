export function TagList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="rounded-block bg-raised px-2 py-0.5 text-sm text-ink">{item}</li>
      ))}
    </ul>
  );
}
