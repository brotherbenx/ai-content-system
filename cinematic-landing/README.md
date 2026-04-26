# Cinematic Landing — Atelier

Single-page premium landing site with a **scroll-scrubbed video frame sequence** in the hero (the AirPods Pro pattern), built with Vite + React 18 + TypeScript + Tailwind v4 + Framer Motion + shadcn/ui.

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:5173>.

## The frame sequence

The hero canvas swaps frames per scroll position. Frames live in `public/frames/` as `frame_0001.jpg` … `frame_NNNN.jpg`. The frame count is the single source of truth at `src/lib/constants.ts` (`FRAME_COUNT`).

A placeholder set of 240 generated frames ships with the repo so the site renders out of the box.

### Replacing with real video

Drop your source video at `input/source.mp4` (gitignored) and run ffmpeg:

```bash
mkdir -p input public/frames
rm -f public/frames/*.jpg

ffmpeg -i input/source.mp4 \
  -vf "fps=30,scale='min(1920,iw)':'-2':flags=lanczos" \
  -q:v 3 \
  public/frames/frame_%04d.jpg

# Update FRAME_COUNT in src/lib/constants.ts to match
ls public/frames | wc -l
```

Optional WebP for ~40% smaller payload (set `FRAME_EXT = "webp"` in constants):

```bash
for f in public/frames/*.jpg; do
  cwebp -q 82 "$f" -o "${f%.jpg}.webp" && rm "$f"
done
```

If ffmpeg is not installed, the placeholder generator works with no native deps:

```bash
node scripts/generate-placeholder-frames.mjs
```

## Tuning

- `FRAME_COUNT` — number of frames in `public/frames/`
- Hero scrub distance — `h-[250vh]` on the outer hero `<section>`. Increase to `300vh+` for longer sequences, decrease for shorter ones.
- Color tokens — `:root` HSL triplets in `src/index.css` (`--ink`, `--cream`, `--ochre`, `--terra`).
- Fonts — Oswald (display) + Inter (body), self-hosted via `@fontsource/*`.

## Build

```bash
npm run build
npm run preview
```

## Structure

```
src/
  App.tsx                 # composes the page
  components/
    Navbar.tsx            # floating glass pill
    Hero.tsx              # scrub-sequence + headline
    ScrubSequence.tsx     # canvas frame renderer
    BlurText.tsx          # word-stagger headlines
    ServicesBento.tsx     # asymmetric 6-card grid
    Pourquoi.tsx          # 4-column why-us
    Process.tsx           # 4 numbered steps
    Stats.tsx             # animated counters
    Testimonials.tsx      # dual-direction marquee
    Faq.tsx               # sticky-title accordion
    CtaFooter.tsx         # closing CTA + footer
    ui/{button,accordion}.tsx
  lib/
    constants.ts          # FRAME_COUNT, FRAMES_PATH, FRAME_EXT
    utils.ts              # cn() helper
public/
  frames/frame_NNNN.jpg
```
