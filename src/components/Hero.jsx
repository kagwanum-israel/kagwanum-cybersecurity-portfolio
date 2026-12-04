import { profile } from '../data/profile'

function Hero() {
  const socials = [
    { label: 'GitHub', href: profile.links.github },
    { label: 'LinkedIn', href: profile.links.linkedin },
  ].filter((social) => social.href)

  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <p className="font-mono text-sm text-accent-400">{profile.role}</p>

      <h1 className="mt-4 text-4xl font-bold sm:text-6xl">{profile.name}</h1>

      <p className="mt-4 max-w-3xl text-2xl text-ink-100 sm:text-3xl">
        {profile.headline}
      </p>

      <p className="mt-6 max-w-2xl text-lg text-ink-300">{profile.intro}</p>

      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href="#projects"
          className="rounded-lg bg-accent-400 px-5 py-3 font-semibold text-ink-950 hover:bg-accent-500"
        >
          View projects
        </a>
        <a
          href="#contact"
          className="rounded-lg border border-ink-700 px-5 py-3 font-semibold text-ink-100 hover:border-accent-400 hover:text-accent-400"
        >
          Contact me
        </a>
      </div>

      {socials.length > 0 && (
        <ul className="mt-8 flex gap-6">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-300 underline-offset-4 hover:text-accent-400 hover:underline"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Hero