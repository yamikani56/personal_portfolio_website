import { skillGroups } from "../data/portfolioData.js";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-lime-300">
          My toolkit
        </p>

        <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Programming Languages
        </h2>

        <p className="mt-4 leading-7 text-white/60">
          These are the languages behind my code explorations and the
          thoughtful, accessible experiences I aim to build.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <article
            key={group.title}
            className="reveal-on-scroll stagger-card skill-group-card rounded-2xl p-6"
          >
            <div className="skill-card-heading">
              <h3 className="text-lg font-semibold">{group.title}</h3>
            </div>

            <div className="mt-5 space-y-5">
              {group.skills.map((skill) => (
                <div key={skill.language} className="skill-card-item">
                  <div className="flex items-center gap-3">
                    <span className="skill-card-icon" aria-hidden="true">
                      {skill.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-white/90">
                        {skill.language}
                      </p>
                      <p className="mt-0.5 text-xs text-white/40">
                        Featured in code demo
                      </p>
                    </div>
                    <span className="skill-card-tag">Language</span>
                  </div>
                  <div className="skill-card-bar" aria-hidden="true">
                    <span />
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
