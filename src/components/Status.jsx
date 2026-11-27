export default function Status({ children }) {
  if (!children) return null
  return (
    <span className="rounded-full bg-accent/15 px-2.5 py-0.5 font-mono text-[0.7rem] uppercase tracking-wider text-accent">
      {children}
    </span>
  )
}
