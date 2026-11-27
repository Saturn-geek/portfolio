import Tags from './Tags.jsx'

const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind', 'Bootstrap', 'PHP', 'MySQL', 'Figma', 'UI/UX']

export default function About() {
  return (
    <section id="about" className="border-t border-line py-14 md:py-24">
      <div className="fade mx-auto max-w-5xl px-4">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">About</p>
        <h2 className="mt-2 mb-6 text-4xl font-extrabold tracking-tight md:text-6xl">Hi, I'm Francis.</h2>
        <p className="mb-6 max-w-[60ch] text-warm">
          I'm a web developer and UI/UX designer based in Nigeria. I design interfaces in Figma, then build them
          for the web and mobile, so the thing that ships looks and feels like the thing that was designed.
        </p>
        <Tags items={skills} label="Skills" />
      </div>
    </section>
  )
}
