import { motion } from "motion/react";
import { BlurText } from "@/components/BlurText";

type Step = { n: string; title: string; body: string };

const STEPS: Step[] = [
  {
    n: "1",
    title: "Listen",
    body: "A working session, no slide deck. We hear the problem in your words first.",
  },
  {
    n: "2",
    title: "Frame",
    body: "Strategy, references, scope. A single page that anchors every decision.",
  },
  {
    n: "3",
    title: "Make",
    body: "Tight feedback loops, real artifacts every week. No dark studio months.",
  },
  {
    n: "4",
    title: "Ship",
    body: "Launch hand-off, training, six weeks of on-call after go-live.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="relative py-28 md:py-40 border-t border-border/40"
    >
      <div className="max-w-[var(--max)] mx-auto px-[var(--gutter)] flex flex-col items-center text-center gap-5">
        <span className="liquid-glass rounded-full px-4 py-1.5 text-xs text-foreground/80">
          <span className="relative z-10">How we work</span>
        </span>
        <BlurText
          as="h2"
          text="Four steps. No mystery."
          className="font-display uppercase text-4xl md:text-6xl leading-[0.9] tracking-tight"
        />
        <p className="font-body text-base md:text-lg text-foreground/65 max-w-2xl leading-relaxed">
          A linear, transparent process from first call to launch day.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-0 relative mt-16 max-w-[var(--max)] mx-auto px-[var(--gutter)]">
        {STEPS.map((step, i) => (
          <motion.div
            key={step.n}
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.7,
              delay: i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative px-2 md:px-6 py-10 md:py-14 flex flex-col gap-4 items-start"
          >
            <span className="font-display text-[96px] md:text-[140px] leading-none text-primary/25 -mb-6 select-none">
              {step.n.padStart(2, "0")}
            </span>
            <h3 className="font-display uppercase text-2xl md:text-3xl tracking-tight">
              {step.title}
            </h3>
            <p className="font-body text-sm text-foreground/65 leading-relaxed max-w-[30ch]">
              {step.body}
            </p>
            {i < STEPS.length - 1 && (
              <div className="hidden md:block absolute top-20 right-0 h-px w-full bg-gradient-to-r from-border/60 via-border/30 to-transparent" />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
