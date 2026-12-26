import { useEffect, useState } from "react";
import AboutSection from "./components/AboutSection.jsx";
import CodeShowcase from "./components/CodeShowcase.jsx";
import ContactSection from "./components/ContactSection.jsx";
import CvAdminPortal from "./components/CvAdminPortal.jsx";
import FeedbackSection from "./components/FeedbackSection.jsx";
import HeroSection from "./components/HeroSection.jsx";
import MusicSection from "./components/MusicSection.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import SkillsSection from "./components/SkillsSection.jsx";
import "./App.css";

function App() {
  const [isCodeVisible, setIsCodeVisible] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal-on-scroll");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      const timeout = window.setTimeout(() => setIsCodeVisible(true), 0);
      return () => window.clearTimeout(timeout);
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.id === "code-animation") {
              setIsCodeVisible(true);
            }
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  if (window.location.pathname === "/cv-admin") {
    return <CvAdminPortal />;
  }

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#050806] text-white">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-lime-500/10 blur-3xl" />

      <SiteHeader />
      <HeroSection />
      <AboutSection />
      <CodeShowcase isVisible={isCodeVisible} />
      <SkillsSection />
      <ProjectsSection />
      <MusicSection />
      <ContactSection />
      <FeedbackSection />
      <SiteFooter />
    </main>
  );
}

export default App;
