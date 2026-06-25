import { useEffect, useState } from "react";

const links = [
  { id: "work", label: "Work" },
  { id: "achievements", label: "Achievements" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
];

export default function Navbar() {
  const [active, setActive] = useState("work");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <div
        className={`flex items-center gap-1 rounded-full border border-white/10 px-2 py-2 backdrop-blur-md transition-colors duration-500 ${
          scrolled ? "bg-surface/80" : "bg-surface/40"
        }`}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="px-3 py-1 text-xs font-display italic text-text-primary"
        >
          PK
        </button>
        <div className="h-4 w-px bg-white/10" />
        {links.map((l) => (
          <button
            key={l.id}
            onClick={() => scrollTo(l.id)}
            className={`rounded-full px-3 py-1 text-xs transition-colors ${
              active === l.id
                ? "bg-white/10 text-text-primary"
                : "text-muted hover:text-text-primary"
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
