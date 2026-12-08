export function TagList({ items }: { items: string[] }) {
  const tags = items.map((item) => item.trim()).filter(Boolean);
  if (tags.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="rounded-full border border-border px-3 py-1 text-xs text-muted">
          {tag}
        </li>
      ))}
    </ul>
  );
}
