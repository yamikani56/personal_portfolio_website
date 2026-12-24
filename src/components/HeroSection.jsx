import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="reveal-on-scroll relative z-10 mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28"
    >
      <div className="hero-copy">
        <div className="hero-enter hero-enter-1 mb-6 flex flex-wrap gap-3">
          <p className="inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/10 px-4 py-2 text-sm text-lime-300">
            <span className="status-dot h-2 w-2 rounded-full bg-lime-400" />
            Available for new opportunities
          </p>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/70">
            <MapPin size={16} className="text-lime-300" aria-hidden="true" />
            Kasungu, Malawi
          </p>
        </div>

        <h1 className="hero-enter hero-enter-2 text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
          Building digital
          <span className="block text-lime-400">
            experiences that matter.
          </span>
        </h1>

        <p className="hero-enter hero-enter-3 mt-6 max-w-xl leading-7 text-white/60">
          I'm a software & full-stack web developer who turns ideas into
          thoughtful, accessible, and responsive websites.
        </p>

        <div className="hero-enter hero-enter-4 mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-6 py-3 font-medium text-black transition hover:bg-lime-300"
          >
            View my work
            <ArrowUpRight size={18} />
          </a>
          <a
            href="/Yamikani-Mnenula-CV.pdf"
            download="Yamikani-Mnenula-CV.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-medium text-white transition hover:border-lime-400/50 hover:bg-lime-400/10 hover:text-lime-300"
          >
            Download CV
            <Download size={18} />
          </a>
        </div>

        <a
          href="mailto:yamikanijohnmnenula@gmail.com"
          className="hero-enter hero-enter-4 mt-4 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-lime-300"
        >
          <Mail size={16} aria-hidden="true" />
          yamikanijohnmnenula@gmail.com
        </a>

        <div className="hero-enter hero-enter-5 mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6">
          <div>
            <p className="text-2xl font-semibold text-lime-400">3+</p>
            <p className="mt-1 text-sm text-white/50">Years learning</p>
          </div>

          <div>
            <p className="text-2xl font-semibold text-lime-400">2+</p>
            <p className="mt-1 text-sm text-white/50">Projects built</p>
          </div>

          <div>
            <p className="text-2xl font-semibold text-lime-400">∞</p>
            <p className="mt-1 text-sm text-white/50">Ideas to explore</p>
          </div>
        </div>
      </div>

      <div className="portrait-frame hero-enter hero-enter-4">
        <img
          src="/profile.jpg"
          alt="Yamikani Mnenula at graduation"
          className="portrait-image"
        />
      </div>
    </section>
  );
}
