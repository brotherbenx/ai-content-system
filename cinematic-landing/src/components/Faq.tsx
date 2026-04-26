import { ArrowUpRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BlurText } from "@/components/BlurText";
import { Button } from "@/components/ui/button";

type Item = { q: string; a: string };

const FAQ_ITEMS: Item[] = [
  {
    q: "What does an engagement actually look like?",
    a: "A first call (45 minutes), a one-page brief, then a two-week scoping sprint that produces a fixed scope, a fixed price, and a fixed date. Most projects ship in 8–14 weeks.",
  },
  {
    q: "How do you price?",
    a: "Fixed-fee per phase, paid in three milestones. We do not bill hourly — it punishes thinking and rewards busywork.",
  },
  {
    q: "Do you work with early-stage startups?",
    a: "Yes, with a smaller minimum. We reserve a quarter of capacity for founders building their first brand or first website.",
  },
  {
    q: "Who actually does the work?",
    a: "The people you meet. We do not outsource and we do not hand you off. Every project has one senior strategist, one senior designer, and one senior engineer from start to finish.",
  },
  {
    q: "What happens after launch?",
    a: "Six weeks of on-call support, free. After that, we offer a light-touch retainer for ongoing motion, copy, and small features.",
  },
  {
    q: "Can you sign an NDA?",
    a: "Of course. Send your form to hello@atelier.studio and we'll return it the same day.",
  },
];

export function Faq() {
  return (
    <section
      id="faq"
      className="relative py-28 md:py-40 border-t border-border/40"
    >
      <div className="max-w-[var(--max)] mx-auto px-[var(--gutter)] grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-12 md:gap-16">
        <div className="md:sticky md:top-24 md:self-start flex flex-col items-start gap-5">
          <span className="liquid-glass rounded-full px-4 py-1.5 text-xs text-foreground/80">
            <span className="relative z-10">FAQ</span>
          </span>
          <BlurText
            as="h2"
            text="Frequently asked."
            className="font-display uppercase text-5xl md:text-6xl leading-[0.9] tracking-tight mt-2"
          />
          <p className="font-body text-base text-foreground/65 max-w-md leading-relaxed">
            Anything else? We answer real email, written by humans, usually
            within the day.
          </p>
          <Button variant="heroGlass" asChild className="mt-2">
            <a href="#cta">
              Talk to a human <ArrowUpRight className="size-4" />
            </a>
          </Button>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {FAQ_ITEMS.map((item, i) => (
            <AccordionItem
              key={item.q}
              value={`item-${i}`}
              className="border-border/30 border-b last:border-b-0"
            >
              <AccordionTrigger className="font-display uppercase text-lg md:text-xl tracking-tight py-6 hover:no-underline data-[state=open]:text-primary">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="font-body text-foreground/70 text-[15px] leading-relaxed pb-6 max-w-[60ch]">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
