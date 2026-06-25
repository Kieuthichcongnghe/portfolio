import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Stat = { value: number; prefix?: string; suffix: string; label: string };

const stats: Stat[] = [
  { value: 6, suffix: "", label: "Data projects shipped" },
  { value: 307, suffix: "K+", label: "Loan records analyzed" },
  { value: 43, prefix: "Top ", suffix: "", label: "Datathon 2026 (of 500+)" },
  { value: 90, suffix: "%+", label: "Best model ROC-AUC" },
];

export default function Stats() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const nums = gsap.utils.toArray<HTMLElement>(".stat-num");
      nums.forEach((el) => {
        const target = Number(el.dataset.value || 0);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => {
            const node = el.querySelector(".num-value");
            if (node) node.textContent = String(Math.floor(obj.v));
          },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="px-6 py-28 md:py-40 max-w-6xl mx-auto">
      <div className="mb-16 max-w-3xl">
        <span className="text-xs text-muted uppercase tracking-[0.3em]">
          04 — About
        </span>
        <h2 className="text-3xl md:text-5xl font-display italic mt-3 leading-tight">
          I turn raw data into{" "}
          <span className="accent-text">credit risk and business insight</span>{" "}
          with a fintech specialist&apos;s depth and an engineer&apos;s hands.
        </h2>
        <p className="mt-6 text-base text-muted leading-relaxed">
          FinTech student seeking a Data Analyst Intern role, working across SQL,
          Python, and data visualization to support analysis and business
          decisions. Focused on credit risk, model monitoring, and growing
          toward data engineering.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-stroke bg-stroke">
        {stats.map((s) => (
          <div key={s.label} className="bg-bg p-8">
            <div className="text-4xl md:text-5xl font-display tabular-nums">
              <span className="stat-num inline-flex" data-value={s.value}>
                {s.prefix}
                <span className="num-value">0</span>
                {s.suffix}
              </span>
            </div>
            <div className="mt-3 text-sm text-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
