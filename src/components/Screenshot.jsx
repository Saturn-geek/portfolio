// Simple line icons for project covers, picked by the "icon" field in src/data/projects.js
const icons = {
  bag: (
    <>
      <path d="M5 8h14l-1 13H6L5 8z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="16" r="3" />
    </>
  ),
  pen: (
    <>
      <path d="M12 2l5 8-5 12-5-12 5-8z" />
      <circle cx="12" cy="11" r="1.5" />
      <path d="M12 12.5V22" />
    </>
  ),
  network: (
    <>
      <path d="M4 6l8-2M4 6l8 8M4 6l8 6M4 18l8-14M4 18l8-6M4 18l8 2M12 4l8 8M12 12l8 0M12 20l8-8" />
      <circle cx="4" cy="6" r="2" />
      <circle cx="4" cy="18" r="2" />
      <circle cx="12" cy="4" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="12" cy="20" r="2" />
      <circle cx="20" cy="12" r="2" />
    </>
  ),
}

// Shows the project screenshot, or a designed cover until one is added in src/data/projects.js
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

  // Decorative: the title is already in the card heading, so screen readers skip the cover
  return (
    <div
      aria-hidden="true"
      className="@container flex aspect-video w-full flex-col justify-between rounded-xl border border-line bg-brown bg-[linear-gradient(135deg,rgb(224_164_88/0.22),transparent_60%)] p-5"
    >
      {icons[project.icon] && (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-10 text-accent"
        >
          {icons[project.icon]}
        </svg>
      )}
      <span className="text-[clamp(1.5rem,9cqw,4rem)] leading-none font-extrabold tracking-tight text-cream">
        {project.title}
      </span>
    </div>
  )
}
