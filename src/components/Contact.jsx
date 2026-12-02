const EMAIL = 'francis.adze@live.com'
const GITHUB = 'https://github.com/saturn-geek'
const LINKEDIN = 'https://www.linkedin.com/in/francis-adze-danjuma/'

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line py-14 md:py-24">
      <div className="fade mx-auto max-w-5xl px-4">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">Contact</p>
        <h2 className="mt-2 mb-6 text-5xl font-extrabold tracking-tight md:text-8xl">Let's build something.</h2>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex min-h-11 items-center rounded-full border border-accent bg-accent px-6 font-semibold text-charcoal"
          >
            Say hello
          </a>
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-full border border-accent px-6 font-semibold text-accent"
          >
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-full border border-accent px-6 font-semibold text-accent"
          >
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
