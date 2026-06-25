import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const words = ["Design", "Create", "Inspire"];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  // counter animation
  useEffect(() => {
    const start = performance.now();

    const animate = (t: number) => {
      const progress = Math.min((t - start) / 2700, 1);
      setCount(Math.floor(progress * 100));

      if (progress < 1) requestAnimationFrame(animate);
      else setTimeout(onComplete, 400);
    };

    const raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // rotating words
  useEffect(() => {
    const i = setInterval(() => {
      setWordIndex((p) => (p + 1) % words.length);
    }, 900);

    return () => clearInterval(i);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between p-6">
      <div className="text-xs text-muted uppercase tracking-[0.3em]">
        Portfolio
      </div>

      <div className="text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={wordIndex}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="text-4xl md:text-6xl font-display italic text-text-primary/80"
          >
            {words[wordIndex]}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-between items-end">
        <div className="text-xs text-muted uppercase tracking-[0.3em] hidden md:block">
          Loading
        </div>

        <div className="text-6xl md:text-8xl font-display tabular-nums">
          {String(count).padStart(3, "0")}
        </div>
      </div>

      <div className="h-[3px] bg-stroke/50 mt-4">
        <div
          className="h-full accent-gradient"
          style={{
            transform: `scaleX(${count / 100})`,
            transformOrigin: "left",
          }}
        />
      </div>
    </div>
  );
}
