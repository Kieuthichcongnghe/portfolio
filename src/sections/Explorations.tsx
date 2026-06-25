import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Group = {
  label: string;
  index: string;
  skills: string[];
};

const groups: Group[] = [
  {
    index: "A",
    label: "Languages & Databases",
    skills: ["Python", "SQL", "MySQL", "PostgreSQL", "SQL Server", "MongoDB"],
  },
  {
    index: "B",
    label: "ML & Analytics",
    skills: [
      "Scikit-learn",
      "LightGBM",
      "XGBoost",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
    ],
  },
  {
    index: "C",
    label: "BI & Visualization",
    skills: [
      "Power BI",
      "DAX",
      "Power Query",
      "Excel",
      "Pivot Tables",
      "Google Sheets",
    ],
  },
  {
    index: "D",
    label: "Big Data & Tools",
    skills: [
      "Apache Spark",
      "Hadoop / HDFS",
      "Git",
      "GitHub",
      "Selenium",
      "BeautifulSoup",
    ],
  },
];

export default function Explorations() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skill-card", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="px-6 py-28 md:py-40 max-w-7xl mx-auto"
    >
      <div className="mb-12">
        <span className="text-xs text-muted uppercase tracking-[0.3em]">
          03 — Toolbox
        </span>
        <h2 className="text-4xl md:text-6xl font-display italic mt-3">
          Tech Stack
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {groups.map((g) => (
          <article
            key={g.label}
            className="skill-card group relative overflow-hidden rounded-2xl border border-stroke bg-surface p-6 md:p-8 transition-colors hover:border-white/20"
          >
            <div className="flex items-start justify-between">
              <h3 className="text-xl md:text-2xl font-display italic text-text-primary">
                {g.label}
              </h3>
              <span className="font-display text-4xl italic text-stroke transition-colors group-hover:text-white/10">
                {g.index}
              </span>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {g.skills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-stroke bg-bg px-3 py-1.5 text-xs text-muted transition-colors group-hover:text-text-primary"
                >
                  {s}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
