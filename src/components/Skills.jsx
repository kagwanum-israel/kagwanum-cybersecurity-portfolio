import { skillGroups } from '../data/skills'

const levelStyles = {
  Beginner: 'border-ink-700 text-ink-300',
  Intermediate: 'border-accent-500 text-accent-400',
}

function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6"
    >
      <h2 className="text-2xl font-bold text-accent-400">Technical skills</h2>
      <p className="mt-2 max-w-2xl text-ink-300">
        An honest snapshot of where I am today. Levels will change as I keep
        practising.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <article
            key={group.category}
            className="rounded-xl border border-ink-700 bg-ink-900 p-5"
          >
            <h3 className="font-semibold text-ink-100">{group.category}</h3>
            <ul className="mt-4 space-y-3">
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <span className="text-ink-100">{skill.name}</span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs ${levelStyles[skill.level]}`}
                  >
                    {skill.level}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills