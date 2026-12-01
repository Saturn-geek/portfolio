export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 px-4 pt-6 pb-10 font-mono text-xs text-warm">
      <span>© {new Date().getFullYear()} Francis Adze Danjuma</span>
      <a
        href="https://www.linkedin.com/in/francis-adze-danjuma/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center hover:text-cream"
      >
        LinkedIn<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </footer>
  )
}
