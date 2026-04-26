import { motion, useInView, useMotionValue, useTransform, animate } from "motion/react";
import { useEffect, useRef } from "react";

type Stat = { value: string; label: string };

const STATS: Stat[] = [
  { value: "240+", label: "Projects shipped" },
  { value: "98%", label: "Client retention" },
  { value: "24h", label: "First reply" },
  { value: "12 yrs", label: "In the craft" },
];

export function Stats() {
  return (
    <section className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-background to-primary/10" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(255,255,255,0.04),transparent_70%)]" />
      </div>
      <div className="absolute top-0 inset-x-0 h-[200px] z-[1] gradient-fade-t" />
      <div className="absolute bottom-0 inset-x-0 h-[200px] z-[1] gradient-fade-b" />

      <div className="liquid-glass rounded-3xl p-10 md:p-14 mx-[var(--gutter)] max-w-[var(--max)] md:mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 relative">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className="flex flex-col items-start relative z-10"
            >
              <StatValue raw={s.value} />
              <span className="font-body text-xs md:text-sm text-foreground/60 mt-3 tracking-wide uppercase">
                {s.label}
              </span>
              {i < STATS.length - 1 && (
                <div
                  className="hidden md:block absolute top-1/2 -translate-y-1/2 right-0 -mr-6 w-px h-12 bg-border/40"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatValue({ raw }: { raw: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const match = raw.match(/^([\d.]+)(.*)$/);
  const num = match ? parseFloat(match[1]) : NaN;
  const suffix = match ? match[2] : "";
  const isNumeric = !Number.isNaN(num);

  const mv = useMotionValue(0);
  const display = useTransform(mv, (v) => {
    const rounded = Number.isInteger(num) ? Math.round(v) : v.toFixed(1);
    return `${rounded}${suffix}`;
  });

  useEffect(() => {
    if (!inView || !isNumeric) return;
    const controls = animate(mv, num, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, isNumeric, mv, num]);

  return (
    <span
      ref={ref}
      className="font-display italic text-5xl md:text-6xl lg:text-7xl leading-none text-foreground"
    >
      {isNumeric ? <motion.span>{display}</motion.span> : raw}
    </span>
  );
}
