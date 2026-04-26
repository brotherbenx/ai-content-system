import { motion } from "motion/react";
import { ArrowUpRight, Play } from "lucide-react";
import { ScrubSequence } from "@/components/ScrubSequence";
import { BlurText } from "@/components/BlurText";
import { Button } from "@/components/ui/button";
import { FRAME_COUNT, FRAME_EXT, FRAMES_PATH } from "@/lib/constants";

const PARTNERS = ["Cartier", "Aesop", "Loro Piana", "Hermès", "Bang & Olufsen"];

type HeroProps = {
  scrollRef: React.RefObject<HTMLElement | null>;
};

export function Hero({ scrollRef }: HeroProps) {
  return (
    <section
      ref={scrollRef}
      className="relative h-[250vh] bg-background"
      aria-label="Hero"
    >
      <p className="sr-only">
        Cinematic intro reel showing Atelier's craft, captured frame by frame.
      </p>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <ScrubSequence
          framesPath={FRAMES_PATH}
          frameCount={FRAME_COUNT}
          ext={FRAME_EXT}
          scrollTargetRef={scrollRef}
          className="absolute inset-0 w-full h-full z-0"
        />
        <div className="absolute inset-0 z-[1] bg-[radial-gradient(120%_80%_at_50%_60%,transparent_40%,rgba(0,0,0,0.55)_100%)]" />
        <div className="absolute bottom-0 inset-x-0 h-[40vh] z-[2] gradient-fade-b" />

        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="liquid-glass rounded-full px-1 py-1 inline-flex items-center gap-2">
              <span className="bg-foreground text-background rounded-full px-3 py-1 text-xs font-semibold relative z-10">
                New
              </span>
              <span className="pr-3 text-sm text-foreground/85 relative z-10">
                Built for what's next
              </span>
            </div>
          </motion.div>

          <BlurText
            text="Move, quietly."
            as="h1"
            className="mt-6 font-display uppercase text-[clamp(56px,9vw,144px)] leading-[0.92] tracking-[-0.02em] text-foreground max-w-[14ch]"
            delay={0.09}
            startDelay={0.15}
          />

          <motion.p
            initial={{ filter: "blur(10px)", opacity: 0, y: 16 }}
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            transition={{
              delay: 0.9,
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 font-body text-base md:text-lg text-foreground/70 max-w-xl leading-relaxed"
          >
            One studio. Zero friction. We design, build, and ship the moments
            people remember.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="mt-10 flex items-center gap-3 flex-wrap justify-center"
          >
            <Button variant="hero" asChild>
              <a href="#cta">
                Start now <ArrowUpRight className="size-4" />
              </a>
            </Button>
            <Button variant="heroGlass" asChild>
              <a href="#cta">
                <Play className="size-4 fill-current" /> Watch film
              </a>
            </Button>
          </motion.div>

          <div className="absolute bottom-10 inset-x-0 flex flex-col items-center gap-4">
            <span className="liquid-glass rounded-full px-4 py-1.5 text-xs font-body text-foreground/80">
              <span className="relative z-10">Trusted by</span>
            </span>
            <div className="flex items-center gap-8 md:gap-14 flex-wrap justify-center px-6">
              {PARTNERS.map((p) => (
                <span
                  key={p}
                  className="font-display italic text-xl md:text-2xl text-foreground/70 tracking-tight"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
