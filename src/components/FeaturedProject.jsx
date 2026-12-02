import Screenshot from './Screenshot.jsx'
import Status from './Status.jsx'
import Tags from './Tags.jsx'

export default function FeaturedProject({ project }) {
  return (
    <article className="fade rounded-2xl bg-brown p-5 md:p-10">
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <span className="font-mono text-xs uppercase tracking-widest text-accent">
          Featured · {project.category} · {project.year}
        </span>
        <Status>{project.status}</Status>
      </div>

      <h3 className="mt-3 mb-2 text-4xl font-extrabold tracking-tight md:text-6xl">{project.title}</h3>
      <p className="mb-4 text-lg text-warm">{project.hook}</p>
      <Tags items={project.tags} label="Tech used" />

      {project.flow && (
        // Numbered steps on a thin line: vertical on phones, horizontal from md up
        <ol
          className="relative mt-6 flex flex-col gap-3 before:absolute before:top-3 before:bottom-3 before:left-3 before:w-px before:-translate-x-1/2 before:bg-line md:flex-row md:gap-0 md:before:right-[10%] md:before:bottom-auto md:before:left-[10%] md:before:h-px md:before:w-auto md:before:translate-x-0"
          aria-label="How an order flows through the system"
        >
          {project.flow.map((step, i) => (
            <li
              key={step}
              className="relative flex items-center gap-3 font-mono text-sm md:flex-1 md:flex-col md:gap-2 md:text-center"
            >
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-charcoal">
                {i + 1}
              </span>
              {step}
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
