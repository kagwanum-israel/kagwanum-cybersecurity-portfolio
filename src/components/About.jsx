import { profile } from '../data/profile'

function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6"
    >
      <h2 className="text-2xl font-bold text-accent-400">About me</h2>

      <div className="mt-6 max-w-3xl space-y-4 text-ink-300">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <h3 className="mt-10 text-sm font-semibold uppercase tracking-wide text-ink-100">
        Areas of focus
      </h3>
      <ul className="mt-4 flex flex-wrap gap-3">
        {profile.focusAreas.map((area) => (
          <li
            key={area}
            className="rounded-full border border-ink-700 bg-ink-900 px-4 py-2 text-sm text-ink-100"
          >
            {area}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default About