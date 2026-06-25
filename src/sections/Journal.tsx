import { motion } from "framer-motion";

type Item = {
  title: string;
  subtitle: string;
  date: string;
  tag: string;
  link?: string;
};

const items: Item[] = [
  {
    title: "Top 43 / 500+ — Datathon 2026 The Gridbreaker",
    subtitle: "National data science competition",
    date: "2026",
    tag: "Competition",
    link: "https://bit.ly/4dTTUNJ",
  },
  {
    title: "ATTACKER 2025 — Discovering Fintech & Digital Assets",
    subtitle: "Fintech & digital assets program",
    date: "2025",
    tag: "Program",
    link: "https://bit.ly/4tP2vWQ",
  },
  {
    title: "Microsoft Office Specialist: Excel Associate 2019",
    subtitle: "Certified Excel proficiency",
    date: "2024",
    tag: "Certification",
    link: "https://bit.ly/4tMJmEX",
  },
];

export default function Journal() {
  return (
    <section id="achievements" className="px-6 py-28 md:py-40 max-w-5xl mx-auto">
      <div className="mb-12">
        <span className="text-xs text-muted uppercase tracking-[0.3em]">
          02 — Credentials
        </span>
        <h2 className="text-4xl md:text-6xl font-display italic mt-3">
          Achievements
        </h2>
      </div>

      {/* Education highlight */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="mb-6 rounded-3xl border border-stroke bg-surface p-6 md:p-8"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-xl md:text-2xl font-display italic text-text-primary">
            University of Finance – Marketing
          </h3>
          <span className="text-xs text-muted">Aug 2023 – Present</span>
        </div>
        <p className="mt-2 text-sm text-muted">
          Bachelor of Financial Technology (FinTech) · GPA{" "}
          <span className="accent-text font-medium">3.24 / 4.0</span> · Ho Chi
          Minh City, Vietnam
        </p>
      </motion.div>

      <div className="flex flex-col gap-3">
        {items.map((p, i) => (
          <motion.a
            key={p.title}
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="group flex items-center justify-between gap-4 rounded-full border border-stroke bg-surface px-6 py-5 transition-colors hover:border-white/20 hover:bg-white/[0.04]"
          >
            <div className="flex items-center gap-4 min-w-0">
              <span className="hidden sm:inline-flex shrink-0 rounded-full border border-stroke px-3 py-1 text-[10px] uppercase tracking-widest text-muted">
                {p.tag}
              </span>
              <div className="min-w-0">
                <h3 className="truncate text-base md:text-lg text-text-primary">
                  {p.title}
                </h3>
                <p className="truncate text-xs text-muted">{p.subtitle}</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-4 text-xs text-muted">
              <span>{p.date}</span>
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
