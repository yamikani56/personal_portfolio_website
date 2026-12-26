import { useEffect, useState } from "react";
import { ArrowUpRight, Code2, Menu, X } from "lucide-react";

const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "entertainment", label: "Music" },
  { id: "contacts", label: "Contacts" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const updateActiveSection = () => {
      const activationPoint = window.innerHeight * 0.32;
      const currentSection = navLinks.reduce(
        (active, link) => {
          const section = document.getElementById(link.id);
          if (!section) return active;

          const top = section.getBoundingClientRect().top;
          return top <= activationPoint && top > active.top
            ? { id: link.id, top }
            : active;
        },
        { id: "", top: Number.NEGATIVE_INFINITY },
      ).id;

      setActiveSection(currentSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const handleNavClick = (sectionId) => {
    setIsMenuOpen(false);
    setActiveSection(sectionId);
  };

  return (
    <header className="site-header sticky top-0 z-50 w-full">
      <div className="site-header-inner mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#home"
          className="flex items-center gap-2 text-lg font-semibold"
        >
          <Code2 className="text-lime-400" size={22} />
          <span>Yamikani Mnenula</span>
        </a>

        <button
          type="button"
          className="mobile-menu-toggle rounded-lg border border-white/10 p-2 text-white transition hover:border-lime-400/40 hover:text-lime-300 md:hidden"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`mobile-nav text-sm text-white/70 md:gap-8 ${isMenuOpen ? "is-open" : ""}`}
        >
          {navLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => handleNavClick(id)}
              className={activeSection === id ? "is-active" : undefined}
              aria-current={activeSection === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
          <a href="/cv-admin" onClick={() => setIsMenuOpen(false)}>
            CV Portal
          </a>
          <a
            onClick={() => setIsMenuOpen(false)}
            href="#contacts"
            className="mobile-nav-cta"
          >
            Let’s talk <ArrowUpRight size={16} />
          </a>
        </nav>

        <a
          href="#contacts"
          className="hidden rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition hover:bg-lime-300 md:inline-flex"
        >
          Let's talk
        </a>
      </div>
    </header>
  );
}
