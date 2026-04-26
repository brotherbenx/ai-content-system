import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { label: "Work", href: "#services" },
  { label: "Why us", href: "#why" },
  { label: "Process", href: "#process" },
  { label: "Voices", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 40);
  });

  return (
    <>
      <motion.div
        data-scrolled={scrolled}
        animate={{ top: scrolled ? 8 : 16 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-1/2 -translate-x-1/2 z-50 w-[min(1200px,calc(100vw-32px))]"
      >
        <div className="liquid-glass rounded-full px-2 py-2 flex items-center justify-between gap-4 data-[scrolled=true]:backdrop-blur-xl">
          <a href="#" className="flex items-center gap-2 pl-3 relative z-10">
            <div className="size-6 rounded-full bg-gradient-to-br from-primary to-secondary" />
            <span className="font-display text-lg tracking-tight uppercase">
              Atelier
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1 relative z-10">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 text-sm text-foreground/80 hover:text-foreground transition-colors font-body"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1 relative z-10">
            <Button
              variant="heroSolid"
              size="sm"
              asChild
              className="hidden sm:inline-flex"
            >
              <a href="#cta">
                Get Started <ArrowUpRight className="size-4" />
              </a>
            </Button>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setOpen((s) => !s)}
              className="md:hidden size-10 rounded-full flex items-center justify-center text-foreground hover:bg-foreground/5"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </motion.div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="fixed inset-x-4 top-20 z-40 md:hidden"
        >
          <div className="liquid-glass rounded-3xl p-6 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-base text-foreground/80 hover:text-foreground transition-colors font-body relative z-10"
              >
                {item.label}
              </a>
            ))}
            <Button variant="hero" asChild className="mt-2 w-full">
              <a href="#cta" onClick={() => setOpen(false)}>
                Get Started <ArrowUpRight className="size-4" />
              </a>
            </Button>
          </div>
        </motion.div>
      )}
    </>
  );
}
