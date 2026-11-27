export default function Tags({ items, label }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="rounded-full border border-line px-2.5 py-1 font-mono text-xs text-warm">
          {item}
        </li>
      ))}
    </ul>
  )
}
