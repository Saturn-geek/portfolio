const points = [
  {
    title: 'Design first',
    text: 'I sketch and test the experience before writing a line of code.',
  },
  {
    title: 'Build fast for slow networks',
    text: 'Light pages that load quickly on mobile data, not just office Wi-Fi.',
  },
  {
    title: 'Keep it simple',
    text: "Fewer moving parts, so it's easier to use and easier to maintain.",
  },
]

export default function HowIWork() {
  return (
    <section className="border-t border-line py-14 md:py-24">
      <div className="mx-auto max-w-5xl px-4">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">Process</p>
        <h2 className="mt-2 mb-6 text-4xl font-extrabold tracking-tight md:text-6xl">How I work</h2>
        <ol className="grid gap-6 md:grid-cols-3">
          {points.map((point, i) => (
            <li key={point.title} className="fade">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-1 mb-1.5 text-xl font-bold">{point.title}</h3>
              <p className="text-warm">{point.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
