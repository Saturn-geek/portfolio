import { useEffect } from 'react'
import { projects } from './data/projects.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import FeaturedProject from './components/FeaturedProject.jsx'
import ProjectCard from './components/ProjectCard.jsx'
import HowIWork from './components/HowIWork.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  // Fade elements with the "fade" class in as they scroll into view (styles in index.css)
  useEffect(() => {
    document.documentElement.classList.add('fade-ready')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 },
    )
    document.querySelectorAll('.fade').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <>
      <Header />
      <main id="top">
        <Hero />

        <section id="work" className="border-t border-line py-14 md:py-24">
          <div className="mx-auto max-w-5xl px-4">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">Selected work</p>
            <h2 className="mt-2 mb-6 text-4xl font-extrabold tracking-tight md:text-6xl">Work</h2>

            <div className="grid gap-4">
              {featured.map((project) => (
                <FeaturedProject key={project.title} project={project} />
              ))}
              <div className="grid gap-4 md:grid-cols-2">
                {others.map((project, i) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    number={String(i + 1).padStart(2, '0')}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <HowIWork />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
