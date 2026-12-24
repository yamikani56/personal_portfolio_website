import { ArrowUpRight, Camera, MessageCircle } from "lucide-react";

export default function ContactSection() {
  return (
    <section
      id="contacts"
      className="reveal-on-scroll relative z-10 mx-auto max-w-6xl px-6 pb-20 pt-20 md:pb-28 md:pt-28"
    >
      <div className="rounded-3xl border border-lime-400/20 bg-lime-400/[0.06] px-6 py-12 text-center sm:px-10 md:py-16">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-lime-300">
          Let’s connect
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl">
          Have an idea or opportunity?
          <span className="block text-lime-400">
            Let’s build something great.
          </span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-white/60">
          I’m open to learning opportunities, collaborations, and projects where
          I can contribute and grow.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="https://github.com/yamikani56/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-6 py-3 font-medium text-black transition hover:bg-lime-300"
          >
            View GitHub
            <ArrowUpRight size={18} />
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-medium text-white transition hover:border-lime-400/40 hover:text-lime-300"
          >
            Back to introduction
            <ArrowUpRight size={18} />
          </a>
        </div>
        <div
          aria-label="Social media links"
          className="mt-6 flex flex-wrap justify-center gap-3"
        >
          <a
            href="https://wa.me/+265885324030"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-white/65 transition hover:border-lime-400/40 hover:text-lime-300"
          >
            <MessageCircle size={18} aria-hidden="true" />
            WhatsApp
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a
            href="https://web.facebook.com/yamikani.mnenula/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-white/65 transition hover:border-lime-400/40 hover:text-lime-300"
          >
            <span aria-hidden="true" className="text-lg font-bold leading-none">
              f
            </span>
            Facebook
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a
            href="https://www.instagram.com/yamikani_john_mnenula/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-white/65 transition hover:border-lime-400/40 hover:text-lime-300"
          >
            <Camera size={18} aria-hidden="true" />
            Instagram
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
