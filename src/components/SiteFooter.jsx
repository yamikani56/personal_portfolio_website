export default function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-white/40 sm:flex-row">
        <p>© {new Date().getFullYear()} Yamikani Mnenula</p>
        <a className="transition hover:text-lime-300" href="#home">
          Back to top
        </a>
      </div>
    </footer>
  );
}
