import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  FileText,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

export default function HeroSection() {
  const [isCvFormOpen, setIsCvFormOpen] = useState(false);
  const [isCvSending, setIsCvSending] = useState(false);
  const [cvRequestError, setCvRequestError] = useState("");
  const [cvRequestSuccess, setCvRequestSuccess] = useState("");

  const handleCvRequest = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") ?? "").trim();

    setCvRequestError("");
    setCvRequestSuccess("");
    setIsCvSending(true);

    try {
      const response = await fetch("/api/cv-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "The CV email could not be sent.");
      }

      setCvRequestSuccess("Your CV has been sent to your email.");
      form.reset();
    } catch (error) {
      setCvRequestError(
        error instanceof Error
          ? error.message
          : "The CV email could not be sent due to an unexpected error.",
      );
    } finally {
      setIsCvSending(false);
    }
  };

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
          <button
            type="button"
            aria-expanded={isCvFormOpen}
            aria-controls="cv-request-form"
            onClick={() => {
              setIsCvFormOpen((open) => !open);
              setCvRequestError("");
              setCvRequestSuccess("");
            }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-medium text-white transition hover:border-lime-400/50 hover:bg-lime-400/10 hover:text-lime-300"
          >
            Request my CV
            <FileText size={18} aria-hidden="true" />
          </button>
        </div>

        {isCvFormOpen && (
          <form
            id="cv-request-form"
            onSubmit={handleCvRequest}
            className="mt-5 max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-5"
          >
            <label
              htmlFor="cv-request-email"
              className="block text-sm font-medium text-white/80"
            >
              Email address
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              <input
                id="cv-request-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder="you@example.com"
                className="min-w-0 flex-1 rounded-full border border-white/15 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-lime-400/50"
              />
              <button
                type="submit"
                disabled={isCvSending}
                aria-busy={isCvSending}
                className={`cv-send-button inline-flex items-center gap-2 rounded-full bg-lime-400 px-5 py-3 text-sm font-medium text-black transition hover:bg-lime-300 disabled:cursor-wait disabled:opacity-70 ${
                  isCvSending ? "is-sending" : ""
                } ${cvRequestSuccess ? "is-sent" : ""}`}
              >
                <span className="cv-send-button__plane" aria-hidden="true">
                  <Send size={16} />
                </span>
                <span className="cv-send-button__label" aria-live="polite">
                  {isCvSending
                    ? "Sending..."
                    : cvRequestSuccess
                      ? "Sent!"
                      : "Email me the CV"}
                </span>
                <span className="cv-send-button__check" aria-hidden="true">
                  <Check size={16} />
                </span>
              </button>
            </div>
            <p className="mt-3 text-xs leading-5 text-white/45">
              Your email is sent to Brevo to deliver the CV; this website
              doesn’t save it in its database.
            </p>
            {cvRequestError && (
              <p className="mt-3 text-sm text-rose-300" role="alert">
                {cvRequestError}
              </p>
            )}
            {cvRequestSuccess && (
              <p className="mt-3 text-sm text-lime-300" role="status">
                {cvRequestSuccess}
              </p>
            )}
          </form>
        )}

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
