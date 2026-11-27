import Screenshot from './Screenshot.jsx'
import Status from './Status.jsx'
import Tags from './Tags.jsx'

export default function FeaturedProject({ project }) {
  return (
    <article className="fade rounded-2xl bg-brown p-5 md:p-10">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs uppercase tracking-widest text-accent">
          Featured · {project.category} · {project.year}
        </span>
        <Status>{project.status}</Status>
      </div>

      <h3 className="mt-3 mb-2 text-4xl font-extrabold tracking-tight md:text-6xl">{project.title}</h3>
      <p className="mb-4 text-lg text-warm">{project.hook}</p>
      <Tags items={project.tags} label="Tech used" />

      {project.flow && (
        <ol
          className="mt-6 flex flex-col gap-2 md:flex-row md:flex-wrap md:items-center"
          aria-label="How an order flows through the system"
        >
          {project.flow.map((step, i) => (
            <li
              key={step}
              className="flex items-center justify-between gap-2 rounded-xl border border-line bg-charcoal px-3.5 py-2.5 font-mono text-sm"
            >
              {step}
              {i < project.flow.length - 1 && (
                <span aria-hidden="true" className="text-accent">
                  <span className="md:hidden">↓</span>
                  <span className="hidden md:inline">→</span>
                </span>
              )}
            </li>
          ))}
        </ol>
      )}

      <div className="mt-6">
        <Screenshot project={project} />
      </div>
    </article>
  )
}
