import { motion } from "motion/react";
import {
  Award,
  Clock,
  Leaf,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { BlurText } from "@/components/BlurText";

type Reason = {
  icon: LucideIcon;
  title: string;
  body: string;
};

const REASONS: Reason[] = [
  {
    icon: ShieldCheck,
    title: "Senior, every seat",
    body: "No juniors hidden behind a partner deck. The people who pitch are the people who ship.",
  },
  {
    icon: Clock,
    title: "On time, always",
    body: "Calendars in writing, dates we hit. Surprises happen — slipped deadlines don't.",
  },
  {
    icon: Leaf,
    title: "Sustainable craft",
    body: "Carbon-aware production, paper sourced honestly, code that lasts. Quietly responsible.",
  },
  {
    icon: Award,
    title: "Award-winning",
    body: "D&AD, Webby, Brand New. Recognition is a side-effect of the work, not the goal.",
  },
];

export function Pourquoi() {
  return (
    <section
      id="why"
      className="relative py-28 md:py-40 border-t border-border/40"
    >
      <div className="max-w-[var(--max)] mx-auto px-[var(--gutter)] flex flex-col items-center text-center gap-5">
        <span className="liquid-glass rounded-full px-4 py-1.5 text-xs text-foreground/80">
          <span className="relative z-10">Why us</span>
        </span>
        <BlurText
          as="h2"
          text="Premium isn't a price tier. It's a temperament."
          className="font-display uppercase text-4xl md:text-6xl leading-[0.9] max-w-[18ch] tracking-tight"
        />
        <p className="font-body text-base md:text-lg text-foreground/65 max-w-2xl leading-relaxed">
          Four reasons clients stay for years, not quarters.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-16 max-w-[var(--max)] mx-auto px-[var(--gutter)]">
        {REASONS.map((r, i) => {
          const Icon = r.icon;
          return (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="liquid-glass rounded-2xl p-7 flex flex-col gap-5 min-h-[260px]"
            >
              <div className="liquid-glass-strong rounded-full w-11 h-11 flex items-center justify-center relative z-10">
                <Icon className="size-5 text-foreground relative z-10" />
              </div>
              <h3 className="font-display uppercase text-xl tracking-tight relative z-10">
                {r.title}
              </h3>
              <p className="font-body text-sm text-foreground/65 leading-relaxed relative z-10">
                {r.body}
              </p>
              <div className="mt-auto h-px w-10 bg-gradient-to-r from-primary to-transparent relative z-10" />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
