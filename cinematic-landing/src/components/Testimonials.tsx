import { Quote } from "lucide-react";
import { BlurText } from "@/components/BlurText";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "They moved with the precision of a film crew. Every frame, every comma, considered.",
    name: "Camille Rey",
    role: "VP Brand, Maison Verre",
  },
  {
    quote:
      "We replaced two agencies with one Atelier retainer and ship faster than we did with either.",
    name: "Marcus Lin",
    role: "CEO, Halcyon",
  },
  {
    quote:
      "The site converted at 3.4× the previous one inside a week. The work also looks gorgeous.",
    name: "Sara Okonkwo",
    role: "Head of Growth, Lumen",
  },
  {
    quote:
      "Senior people in every meeting. The kind of partnership our board now asks about by name.",
    name: "Henrik Vass",
    role: "Founder, North Atlas",
  },
  {
    quote:
      "A rare combination of craft and discipline. They left the team better than they found it.",
    name: "Yuki Tanabe",
    role: "Creative Director, Onsen",
  },
  {
    quote:
      "Three launches, three on-time deliveries, zero drama. We'll never work any other way.",
    name: "Adam Cole",
    role: "Product Lead, Drift",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-28 md:py-40 border-t border-border/40"
    >
      <div className="max-w-[var(--max)] mx-auto px-[var(--gutter)] flex flex-col items-center text-center gap-5">
        <span className="liquid-glass rounded-full px-4 py-1.5 text-xs text-foreground/80">
          <span className="relative z-10">Voices</span>
        </span>
        <BlurText
          as="h2"
          text="Don't take our word for it."
          className="font-display uppercase text-4xl md:text-6xl leading-[0.9] tracking-tight"
        />
        <p className="font-body text-base md:text-lg text-foreground/65 max-w-2xl leading-relaxed">
          Six recent collaborators on what it's like to ship with Atelier.
        </p>
      </div>

      <div
        className="group relative mt-16 flex flex-col gap-5 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right,transparent,black 8%,black 92%,transparent)",
          WebkitMaskImage:
            "linear-gradient(to right,transparent,black 8%,black 92%,transparent)",
        }}
      >
        <div className="flex gap-5 w-max group-hover:[animation-play-state:paused]" style={{ animation: "marquee 28s linear infinite" }}>
          {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
            <Card key={`row1-${i}`} t={t} />
          ))}
        </div>
        <div className="flex gap-5 w-max group-hover:[animation-play-state:paused]" style={{ animation: "marquee-rev 32s linear infinite" }}>
          {[
            ...TESTIMONIALS.slice(3),
            ...TESTIMONIALS.slice(0, 3),
            ...TESTIMONIALS.slice(3),
            ...TESTIMONIALS.slice(0, 3),
          ].map((t, i) => (
            <Card key={`row2-${i}`} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ t }: { t: Testimonial }) {
  return (
    <div className="liquid-glass rounded-2xl p-7 w-[340px] md:w-[400px] shrink-0 flex flex-col gap-5 min-h-[240px]">
      <Quote className="size-5 text-primary/70 relative z-10" />
      <p className="font-body text-foreground/85 italic leading-relaxed text-[15px] relative z-10">
        {t.quote}
      </p>
      <div className="mt-auto flex items-center gap-3 relative z-10">
        <div className="size-9 rounded-full bg-gradient-to-br from-primary/60 to-secondary/60" />
        <div className="flex flex-col">
          <span className="font-body font-medium text-sm">{t.name}</span>
          <span className="font-body text-xs text-foreground/55 uppercase tracking-wide">
            {t.role}
          </span>
        </div>
      </div>
    </div>
  );
}
