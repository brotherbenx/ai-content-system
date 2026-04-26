import { ArrowUpRight } from "lucide-react";
import { BlurText } from "@/components/BlurText";
import { Button } from "@/components/ui/button";

const FOOTER_LINKS = [
  { label: "Privacy", href: "#" },
  { label: "Imprint", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Press", href: "#" },
];

export function CtaFooter() {
  return (
    <section
      id="cta"
      className="relative min-h-[100vh] flex flex-col items-center justify-between overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-background to-background" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 40%, hsl(var(--primary) / 0.18), transparent 70%)",
          }}
        />
      </div>
      <div className="absolute top-0 inset-x-0 h-[200px] z-[1] gradient-fade-t" />
      <div className="absolute bottom-0 inset-x-0 h-[200px] z-[1] gradient-fade-b" />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-[var(--gutter)] py-32">
        <BlurText
          as="h2"
          text="Ready to move?"
          className="font-display italic text-[clamp(56px,10vw,180px)] leading-[0.88] tracking-[-0.02em] text-center max-w-[16ch]"
        />
        <p className="mt-8 font-body text-base md:text-lg text-foreground/75 max-w-xl text-center">
          One call. One brief. One launch you'll be proud of.
        </p>
        <div className="mt-10 flex items-center gap-3 flex-wrap justify-center">
          <Button variant="hero" asChild>
            <a href="mailto:hello@atelier.studio">
              Get Started <ArrowUpRight className="size-4" />
            </a>
          </Button>
          <Button variant="heroGlass" asChild>
            <a href="#services">Pricing</a>
          </Button>
        </div>
      </div>

      <div className="relative z-10 w-full border-t border-border/40 mt-auto">
        <div className="max-w-[var(--max)] mx-auto px-[var(--gutter)] py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-body text-xs text-foreground/50">
            © 2026 Atelier. All rights reserved.
          </span>
          <nav className="flex items-center gap-6">
            {FOOTER_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="font-body text-xs text-foreground/50 hover:text-foreground/80 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
