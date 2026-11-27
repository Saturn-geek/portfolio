export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-12 pb-16 md:pt-20 md:pb-28">
      {/* Soft amber glow, the page's one decorative effect */}
      <div
        aria-hidden="true"
        className="absolute -top-16 -left-32 -z-10 size-[520px] bg-[radial-gradient(circle,rgb(224_164_88/0.18),transparent_65%)]"
      />
      <div className="mx-auto max-w-5xl px-4">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">// web developer + ui/ux designer</p>
        <h1 className="mt-3 text-5xl leading-none font-extrabold tracking-tight sm:text-7xl md:text-8xl">
          Designer's eye.
          <br />
          <span className="text-accent">Developer's hands.</span>
        </h1>
        <p className="mt-5 mb-7 text-warm">Web developer and UI/UX designer, Nigeria</p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#work"
            className="inline-flex min-h-11 items-center rounded-full border border-accent bg-accent px-6 font-semibold text-charcoal"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center rounded-full border border-accent px-6 font-semibold text-accent"
          >
            Hire me
          </a>
        </div>
      </div>
    </section>
  )
}
