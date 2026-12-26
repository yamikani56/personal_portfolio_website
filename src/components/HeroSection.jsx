import { useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  FileText,
  Mail,
  MapPin,
} from "lucide-react";

const LEARNING_START_YEAR = 2023;

export default function HeroSection() {
  const [isCvRequestOpen, setIsCvRequestOpen] = useState(false);
  const [cvEmail, setCvEmail] = useState("");
  const [hasCvConsent, setHasCvConsent] = useState(false);
  const [isCvDownloading, setIsCvDownloading] = useState(false);
  const [cvDownloadError, setCvDownloadError] = useState("");
  const [cvDownloadSuccess, setCvDownloadSuccess] = useState("");
  const yearsLearning = new Date().getFullYear() - LEARNING_START_YEAR;

  const requestCvDownload = async (event) => {
    event.preventDefault();
    setIsCvDownloading(true);
    setCvDownloadError("");
    setCvDownloadSuccess("");

    try {
      const response = await fetch("/api/cv-download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: cvEmail.trim(),
          consent: hasCvConsent,
        }),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(
          result.error || "The CV download could not be started.",
        );
      }

      const cvFile = await response.blob();
      const downloadUrl = URL.createObjectURL(cvFile);
      const downloadLink = document.createElement("a");
      downloadLink.href = downloadUrl;
      downloadLink.download = "Yamikani-Mnenula-CV.pdf";
      document.body.append(downloadLink);
      downloadLink.click();
      downloadLink.remove();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
      setCvEmail("");
      setHasCvConsent(false);
      setCvDownloadSuccess(
        "Your request was recorded and the CV download has started.",
      );
    } catch (error) {
      setCvDownloadError(
        error instanceof Error
          ? error.message
          : "The CV download could not be started. Please try again.",
      );
    } finally {
      setIsCvDownloading(false);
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
            experiences & solutions that matter.
          </span>
        </h1>

        <p className="hero-enter hero-enter-3 mt-6 max-w-xl leading-7 text-white/60">
          I'm a software & full stack developer who turns ideas into thoughtful,
          accessible, responsive websites & software (desktop and mobile).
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
            aria-expanded={isCvRequestOpen}
            aria-controls="cv-request-info"
            onClick={() => setIsCvRequestOpen((open) => !open)}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-medium text-white transition hover:border-lime-400/50 hover:bg-lime-400/10 hover:text-lime-300"
          >
            Request my CV
            <FileText size={18} aria-hidden="true" />
          </button>
        </div>

        {isCvRequestOpen && (
          <form
            id="cv-request-info"
            onSubmit={requestCvDownload}
            className="mt-5 max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-5"
          >
            <label
              htmlFor="cv-request-email"
              className="block text-sm font-medium text-white/80"
            >
              Your email address
            </label>
            <input
              id="cv-request-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              value={cvEmail}
              onChange={(event) => setCvEmail(event.target.value)}
              placeholder="you@example.com"
              className="mt-2 w-full rounded-full border border-white/15 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-lime-400/50"
            />
            <label className="mt-4 flex items-start gap-3 text-xs leading-5 text-white/55">
              <input
                type="checkbox"
                required
                checked={hasCvConsent}
                onChange={(event) => setHasCvConsent(event.target.checked)}
                className="mt-1 accent-lime-400"
              />
              <span>
                I understand my email address and request time will be recorded
                to manage CV access. My email address is not independently
                verified.
              </span>
            </label>
            <button
              type="submit"
              disabled={isCvDownloading}
              aria-busy={isCvDownloading}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-lime-400 px-5 py-3 text-sm font-medium text-black transition hover:bg-lime-300 disabled:cursor-wait disabled:opacity-70"
            >
              <ArrowDownToLine size={16} aria-hidden="true" />
              {isCvDownloading
                ? "Preparing your CV..."
                : "Request & download CV"}
            </button>
            {cvDownloadError && (
              <p className="mt-3 text-sm text-rose-300" role="alert">
                {cvDownloadError}
              </p>
            )}
            {cvDownloadSuccess && (
              <p className="mt-3 text-sm text-lime-300" role="status">
                {cvDownloadSuccess}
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
            <p className="text-2xl font-semibold text-lime-400">
              {yearsLearning}+
            </p>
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
