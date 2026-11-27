// Shows the project screenshot, or a clear placeholder until one is added in src/data/projects.js
export default function Screenshot({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        className="aspect-video w-full rounded-xl border border-line object-cover"
      />
    )
  }

  return (
    <div className="grid aspect-video w-full place-items-center rounded-xl border border-dashed border-line bg-charcoal">
      <span className="font-mono text-xs uppercase tracking-widest text-warm">Screenshot coming soon</span>
    </div>
  )
}
