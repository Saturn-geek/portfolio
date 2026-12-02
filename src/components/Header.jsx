const links = ['Work', 'About', 'Contact']

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-charcoal">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 px-4 py-2">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center font-mono font-semibold"
          aria-label="francis danjuma, back to top"
        >
          francis<span className="text-accent">/</span>danjuma
        </a>
        <nav aria-label="Main">
          <ul className="flex">
            {links.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="inline-flex min-h-11 items-center px-3 font-mono text-sm text-warm hover:text-cream"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
