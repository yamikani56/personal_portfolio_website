import { ArrowUpRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="reveal-on-scroll relative z-10 mx-auto max-w-6xl px-6 py-20 md:py-28"
    >
      <div className="grid gap-8 md:grid-cols-2 md:gap-14">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-lime-300">
            About me
          </p>

          <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
            Curious by nature.
            <span className="block text-lime-400">Developer by choice.</span>
          </h2>
        </div>

        <div className="space-y-5 leading-7 text-white/60">
          <p>
            I’m Yamikani Mnenula, a developer who enjoys turning ideas into
            useful, easy to use digital experiences & solutions.
          </p>
          <p>
            I’m passionate in building projects, learning modern web
            technologies, and paying attention to the details that make a
            website, mobile & native desktop apps not only feel good to use but
            solve real world problem.
          </p>

          <a
            href="#projects"
            className="inline-flex items-center gap-2 font-medium text-lime-300 transition hover:text-lime-200"
          >
            Explore my projects
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
