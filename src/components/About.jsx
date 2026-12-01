import Tags from './Tags.jsx'

const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind', 'Bootstrap', 'PHP', 'MySQL', 'Figma', 'UI/UX']

const bio = [
  "I'm Francis, a web developer and UI/UX designer based in Abuja, Nigeria.",
  "I started out in engineering, with a National Diploma in Civil Engineering and a B.Eng. in Agricultural and Environmental Engineering. For my final year project I trained a neural network to sort yam tubers from images, and that's when I realised how much I enjoyed building with code. I went on to train as a software engineer, and now I design and build for the web.",
  'I like to design first in Figma, then build with clean, simple code. Most of my users are on phones and slow mobile data, so I keep my sites light, fast and easy to use.',
  "When I'm not building, I'm learning: right now that's Flutter, so I can take my designs onto mobile.",
]

export default function About() {
  return (
    <section id="about" className="border-t border-line py-14 md:py-24">
      <div className="fade mx-auto max-w-5xl px-4">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">About</p>
        <h2 className="mt-2 mb-6 text-4xl font-extrabold tracking-tight md:text-6xl">Hi, I'm Francis.</h2>
        <div className="mb-6 max-w-[60ch] space-y-4 text-warm">
          {bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <Tags items={skills} label="Skills" />
      </div>
    </section>
  )
}
