import Screenshot from './Screenshot.jsx'
import Status from './Status.jsx'
import Tags from './Tags.jsx'

export default function ProjectCard({ project, number }) {
  return (
    <article className="fade rounded-2xl bg-brown p-5 md:p-8">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-4xl leading-none font-bold text-accent" aria-hidden="true">
          {number}
        </span>
        <Status>{project.status}</Status>
      </div>

      <h3 className="mt-4 text-2xl font-extrabold tracking-tight">{project.title}</h3>
      <p className="mt-1 mb-2 font-mono text-xs text-warm">
        {project.category} · {project.year}
      </p>
      <p className="mb-4 text-warm">{project.hook}</p>
      <Tags items={project.tags} label="Tools used" />

      <div className="mt-5">
        <Screenshot project={project} />
      </div>
    </article>
  )
}
