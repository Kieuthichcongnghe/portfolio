import { motion } from "framer-motion";

type Work = {
  title: string;
  category: string;
  period: string;
  metric: string;
  tech: string[];
  link: string;
  image: string;
  span: string;
};

const works: Work[] = [
  {
    title: "Credit Portfolio Risk Monitoring",
    category: "Credit Risk · Fintech",
    period: "2026",
    metric: "307K+ loans · 0.78+ ROC-AUC",
    tech: ["Python", "LightGBM", "XGBoost", "Power BI"],
    link: "https://github.com/Kieuthichcongnghe/Credit_Portfolio_Risk_Monitoring",
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1200&auto=format&fit=crop",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Nova Bank Credit Risk",
    category: "Credit Risk · Banking",
    period: "2026",
    metric: "ROC-AUC > 0.90 · default 22% to 15%",
    tech: ["Python", "Gradient Boosting", "SQL"],
    link: "https://github.com/Kieuthichcongnghe/Credit-Risk-Analysis-and-Default-Prediction",
    image:
      "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=900&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "E-commerce Revenue & COGS Forecasting",
    category: "Retail · Datathon Top 43/500+",
    period: "2026",
    metric: "646K+ orders · R2 0.80",
    tech: ["Python", "LightGBM", "EDA"],
    link: "https://github.com/Kieuthichcongnghe/Datathon2026_DataFusion4",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=900&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Customer Analytics Dashboard",
    category: "Customer Analytics · BI",
    period: "2025—26",
    metric: "RFM segmentation · cohort churn",
    tech: ["PostgreSQL", "Power BI", "DAX"],
    link: "https://github.com/Kieuthichcongnghe/chart_powerBI",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=900&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    title: "Financial Complaint Analysis",
    category: "Big Data · NLP",
    period: "2026",
    metric: "127K+ records · $570K savings",
    tech: ["Spark", "Kafka", "MongoDB", "VADER"],
    link: "https://drive.google.com/drive/folders/13mmxttb2R9JDrLXDmjbqSyhCt-3zhEHF",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=900&auto=format&fit=crop",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Retail Sales & Profit Analysis",
    category: "Retail Analytics · BI",
    period: "2026",
    metric: "9.9K txns · R2 0.84 forecast",
    tech: ["Python", "Scikit-learn", "Power BI"],
    link: "https://github.com/Kieuthichcongnghe/RETAIL-SALES-AND-PROFIT-ANALYSIS-FOR-OPERATION-OPTIMIZATION",
    image:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1200&auto=format&fit=crop",
    span: "md:col-span-2 md:row-span-1",
  },
];

const card = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

export default function SelectedWorks() {
  return (
    <section id="work" className="px-6 py-28 md:py-40 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-12">
        <div>
          <span className="text-xs text-muted uppercase tracking-[0.3em]">
            01 — Portfolio
          </span>
          <h2 className="text-4xl md:text-6xl font-display italic mt-3">
            Selected Works
          </h2>
        </div>
        <span className="hidden md:block text-sm text-muted">
          {works.length} projects
        </span>
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-4 auto-rows-[260px] md:auto-rows-[240px] gap-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        transition={{ staggerChildren: 0.12 }}
      >
        {works.map((w) => (
          <motion.a
            key={w.title}
            href={w.link}
            target="_blank"
            rel="noopener noreferrer"
            variants={card}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative overflow-hidden rounded-2xl border border-stroke bg-surface ${w.span}`}
          >
            <img
              src={w.image}
              alt={w.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-50 transition duration-700 group-hover:scale-105 group-hover:opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="relative z-10 flex h-full flex-col justify-end p-5">
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/60">
                {w.category} · {w.period}
              </span>
              <h3 className="mt-1 text-xl md:text-2xl font-display italic text-white">
                {w.title}
              </h3>
              <p className="mt-1 text-xs text-white/70">{w.metric}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {w.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] text-white/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}
