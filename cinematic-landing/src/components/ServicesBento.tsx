import { motion } from "motion/react";
import {
  ArrowUpRight,
  Building2,
  Globe,
  Package,
  Sparkles,
  Truck,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import { BlurText } from "@/components/BlurText";

type Service = {
  icon: LucideIcon;
  title: string;
  body: string;
};

const SERVICES: Service[] = [
  {
    icon: Truck,
    title: "Brand identity",
    body: "Marks, systems, motion. Every detail tuned until the brand feels inevitable.",
  },
  {
    icon: Package,
    title: "Web & product",
    body: "Editorial sites and conversion-grade product surfaces. Fast, premium, on time.",
  },
  {
    icon: Warehouse,
    title: "Studio retainers",
    body: "An always-on creative bench, scaled to your roadmap.",
  },
  {
    icon: Globe,
    title: "Launch films",
    body: "Cinematic short-form for product launches and brand films. Story first.",
  },
  {
    icon: Building2,
    title: "Spatial design",
    body: "Stores, showrooms, pop-ups — the brand in physical space.",
  },
  {
    icon: Sparkles,
    title: "Made to measure",
    body: "Bespoke engagements when the brief defies categories. Tell us the dream.",
  },
];

export function ServicesBento() {
  return (
    <section id="services" className="relative py-28 md:py-40">
      <div className="max-w-[var(--max)] mx-auto px-[var(--gutter)]">
        <div className="flex flex-col items-start gap-5 mb-16 max-w-3xl">
          <span className="liquid-glass rounded-full px-4 py-1.5 text-xs text-foreground/80">
            <span className="relative z-10">What we do</span>
          </span>
          <BlurText
            as="h2"
            text="Everything that moves. Under one roof."
            className="font-display uppercase text-4xl md:text-6xl lg:text-7xl leading-[0.92] tracking-[-0.02em]"
          />
          <p className="font-body text-base md:text-lg text-foreground/65 max-w-xl leading-relaxed">
            Six disciplines, one studio. We treat every engagement as a
            collection of small, impeccable decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-3 gap-4 md:gap-5 md:auto-rows-fr">
          <Card
            service={SERVICES[0]}
            className="md:row-span-2 md:col-span-1 p-8 min-h-[480px]"
            big
          />
          <Card
            service={SERVICES[1]}
            className="md:col-span-1 p-6 min-h-[228px]"
          />
          <Card
            service={SERVICES[2]}
            className="md:col-span-1 p-6 min-h-[228px]"
          />
          <Card
            service={SERVICES[3]}
            className="md:col-span-2 p-7 min-h-[228px]"
            wide
          />
          <Card
            service={SERVICES[4]}
            className="md:col-span-1 p-6 min-h-[228px]"
          />
          <Card
            service={SERVICES[5]}
            className="md:col-span-3 p-7 min-h-[200px]"
            wide
          />
        </div>
      </div>
    </section>
  );
}

function Card({
  service,
  className = "",
  big,
  wide,
}: {
  service: Service;
  className?: string;
  big?: boolean;
  wide?: boolean;
}) {
  const Icon = service.icon;
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className={`liquid-glass rounded-2xl relative overflow-hidden group ${className}`}
    >
      <div className="liquid-glass-strong rounded-full w-11 h-11 flex items-center justify-center mb-5 relative z-10">
        <Icon className="size-5 text-foreground relative z-10" />
      </div>
      <h3
        className={`font-display uppercase tracking-tight mb-3 max-w-[18ch] relative z-10 ${
          big
            ? "text-3xl md:text-4xl leading-[0.95]"
            : wide
            ? "text-2xl md:text-3xl leading-[0.95]"
            : "text-xl md:text-2xl leading-[0.95]"
        }`}
      >
        {service.title}
      </h3>
      <p className="font-body text-sm text-foreground/65 max-w-[38ch] leading-relaxed relative z-10">
        {service.body}
      </p>
      <ArrowUpRight className="absolute top-6 right-6 size-5 text-foreground/30 group-hover:text-foreground/80 transition-colors z-10" />
    </motion.div>
  );
}
