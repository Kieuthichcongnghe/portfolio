import { useEffect, useRef } from "react";
import gsap from "gsap";

const marqueeText = "Available for Data Analyst Intern roles  ·  Let’s talk data  ·  ";

const socials = [
  { label: "Email", href: "mailto:phamngocthekieu@gmail.com" },
  { label: "GitHub", href: "https://github.com/Kieuthichcongnghe" },
  { label: "Portfolio", href: "https://sites.google.com/view/phamngocthekieu" },
];

export default function Footer() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const ctx = gsap.context(() => {
      gsap.to(track, {
        xPercent: -50,
        repeat: -1,
        duration: 18,
        ease: "none",
      });
    }, track);
    return () => ctx.revert();
  }, []);

  return (
    <footer className="border-t border-stroke">
      {/* Marquee */}
      <div className="overflow-hidden py-10 md:py-16">
        <div ref={trackRef} className="flex whitespace-nowrap will-change-transform">
          {Array.from({ length: 2 }).map((_, i) => (
            <span
              key={i}
              className="flex shrink-0 items-center text-5xl md:text-7xl font-display italic text-text-primary/90"
            >
              {Array.from({ length: 4 }).map((__, j) => (
                <span key={j} className="px-4">
                  {marqueeText}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Footer base */}
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pb-12 md:flex-row md:items-end md:justify-between">
        <div>
          <a
            href="mailto:phamngocthekieu@gmail.com"
            className="text-2xl md:text-3xl font-display italic underline-offset-4 hover:underline"
          >
            phamngocthekieu@gmail.com
          </a>
          <p className="mt-3 text-sm text-muted">
            Ho Chi Minh City, Vietnam · +84 332 211 761
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm md:items-end">
          <div className="flex gap-5 text-muted">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-text-primary transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
          <span className="text-xs text-muted">
            © {new Date().getFullYear()} Pham Ngoc The Kieu — Portfolio &apos;26
          </span>
        </div>
      </div>
    </footer>
  );
}
