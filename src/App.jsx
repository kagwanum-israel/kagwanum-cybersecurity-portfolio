import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'

const sections = [
  'projects',
  'certifications',
  'research',
  'contact',
]

function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-ink-950"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Skills />
        {sections.map((id) => (
          <section
            key={id}
            id={id}
            className="mx-auto min-h-[60vh] max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6"
          >
            <h2 className="text-2xl font-bold capitalize text-accent-400">{id}</h2>
            <p className="mt-2 text-ink-300">Placeholder: coming soon.</p>
          </section>
        ))}
      </main>
    </>
  )
}

export default App