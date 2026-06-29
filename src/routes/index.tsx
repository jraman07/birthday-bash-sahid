import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { motion, AnimatePresence, useScroll, useTransform, type PanInfo } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Heart, Mail, Flower2, Gift, Sparkles, Moon, Ribbon, ChevronDown, X, ArrowLeft, ArrowRight,
} from "lucide-react";

import mem1 from "@/assets/mem1.asset.json";
import mem2 from "@/assets/mem2.asset.json";
import mem3 from "@/assets/mem3.asset.json";
import mem4 from "@/assets/mem4.asset.json";
import mem5 from "@/assets/mem5.asset.json";
import mem6 from "@/assets/mem6.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Birthday, Diamond 💎" },
      { name: "description", content: "A little piece of my heart, made just for you — Happy Birthday, my Diamond." },
      { property: "og:title", content: "Happy Birthday, Diamond 💎" },
      { property: "og:description", content: "A little piece of my heart, made just for you." },
    ],
    links: [
      { rel: "preload", as: "image", href: mem1.url, fetchpriority: "high" } as never,
      { rel: "preload", as: "image", href: mem2.url } as never,
      { rel: "preload", as: "image", href: mem3.url } as never,
      { rel: "preload", as: "image", href: mem4.url } as never,
      { rel: "preload", as: "image", href: mem5.url } as never,
      { rel: "preload", as: "image", href: mem6.url } as never,
    ],
  }),
  component: BirthdayPage,
});

/* ──────────────────────────────────────────────────────────────────────────
   Utilities
   ──────────────────────────────────────────────────────────────────────── */

function haptic(ms = 12) {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try { navigator.vibrate(ms); } catch {}
  }
}

/* ──────────────────────────────────────────────────────────────────────────
   Ambient layers: particles, petals, sparkles
   ──────────────────────────────────────────────────────────────────────── */

function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

function FloatingParticles({ count = 18 }: { count?: number }) {
  const mounted = useMounted();
  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 4 + Math.random() * 8,
        delay: Math.random() * 12,
        duration: 14 + Math.random() * 14,
        drift: (Math.random() - 0.5) * 80,
        opacity: 0.35 + Math.random() * 0.5,
      })),
    [count, mounted],
  );
  if (!mounted) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full bg-gold/70 blur-[1px]"
          style={
            {
              left: `${p.left}%`,
              bottom: "-20px",
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              animation: `float-up ${p.duration}s linear ${p.delay}s infinite`,
              ["--drift"]: `${p.drift}px`,
              boxShadow: "0 0 12px rgba(245,199,110,0.7)",
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

function Petals({ count = 12 }: { count?: number }) {
  const mounted = useMounted();
  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 14,
        delay: Math.random() * 14,
        duration: 22 + Math.random() * 14,
        drift: (Math.random() - 0.5) * 200,
        rot: Math.random() * 360,
      })),
    [count, mounted],
  );
  if (!mounted) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((p) => (
        <span
          key={p.id}
          className="absolute"
          style={
            {
              left: `${p.left}%`,
              bottom: "-30px",
              width: p.size,
              height: p.size,
              transform: `rotate(${p.rot}deg)`,
              animation: `float-up ${p.duration}s linear ${p.delay}s infinite`,
              ["--drift"]: `${p.drift}px`,
            } as CSSProperties
          }
        >
          <svg viewBox="0 0 24 24" className="h-full w-full">
            <path
              d="M12 2c4 4 8 6 8 11s-4 9-8 9-8-4-8-9 4-7 8-11z"
              fill="url(#petalGrad)"
              opacity="0.85"
            />
            <defs>
              <linearGradient id="petalGrad" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#F7B5C5" />
                <stop offset="100%" stopColor="#A52A4F" />
              </linearGradient>
            </defs>
          </svg>
        </span>
      ))}
    </div>
  );
}

function Sparkles3({ count = 14 }: { count?: number }) {
  const mounted = useMounted();
  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: 2 + Math.random() * 3,
        delay: Math.random() * 4,
        duration: 2 + Math.random() * 3,
      })),
    [count, mounted],
  );
  if (!mounted) return null;
  return (
    <div className="pointer-events-none absolute inset-0">
      {items.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            boxShadow: "0 0 8px rgba(255,255,255,0.9), 0 0 16px rgba(245,199,110,0.7)",
            animation: `sparkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Reusable section shell
   ──────────────────────────────────────────────────────────────────────── */

function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`snap-section relative flex min-h-[100svh] w-full flex-col items-center justify-center px-6 py-[max(env(safe-area-inset-top),2rem)] ${className}`}
    >
      {children}
    </section>
  );
}

function FadeUp({
  children, delay = 0, className = "",
}: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Section 1 — Hero
   ──────────────────────────────────────────────────────────────────────── */

function HeroSection() {
  const together = { years: 3, months: 8, days: 18 };
  return (
    <Section className="overflow-hidden">
      <div className="absolute inset-0 animated-gradient" />
      <FloatingParticles count={22} />
      <Sparkles3 count={18} />

      <div className="relative z-10 mx-auto max-w-xl text-center">
        <FadeUp>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-rose-deep/80">
            30 · June · 2026
          </p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h1 className="font-display text-5xl leading-[1.05] tracking-tight text-foreground sm:text-6xl md:text-7xl">
            Happy Birthday,
            <br />
            <span className="text-gradient-rose italic">Diamond</span>
            <span className="ml-2 align-middle">💎</span>
          </h1>
        </FadeUp>
        <FadeUp delay={0.25}>
          <p className="mt-6 font-display text-lg italic text-muted-foreground sm:text-xl">
            “A little piece of my heart, made just for you.”
          </p>
        </FadeUp>

        <FadeUp delay={0.45} className="mt-10">
          <div className="glass mx-auto max-w-md rounded-3xl px-6 py-5 text-left">
            <p className="text-[15px] leading-relaxed text-foreground/85">
              Diamond, thank you — for the quiet mornings and the long nights, for being
              the calm in the middle of my noise. Somewhere along the way you became my
              comfort, my favourite thought, the reason ordinary days feel like a gift.
              I’m proud of you, of who you’ve become, of the softness you’ve never lost.
              On your day, I wish you the kind of happiness that stays — today, and always.
            </p>
            <p className="mt-4 font-display text-base italic text-rose-deep">
              Happy Birthday, my Diamond.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.65} className="mt-8">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs text-foreground/70">
            <Heart className="h-3.5 w-3.5 fill-rose-deep stroke-rose-deep" />
            Together <strong className="mx-1 text-rose-deep">{together.years}y {together.months}m {together.days}d</strong>
            and counting
          </div>
        </FadeUp>

        <motion.div
          className="mt-12 flex flex-col items-center text-xs text-muted-foreground"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="tracking-[0.3em] uppercase">Swipe</span>
          <ChevronDown className="mt-1 h-4 w-4" />
        </motion.div>
      </div>
    </Section>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Section 2 — Gallery
   ──────────────────────────────────────────────────────────────────────── */

type Photo = { src: string; caption: string; rot: number };

function GallerySection() {
  const initial: Photo[] = [
  { 
    src: "/w001.png", 
    caption: "That bougainvilleea tunnel – you, in soft winter light.", 
    rot: 0 
  },
  { 
    src: "/w002.png", 
    caption: "Us. Same path, same warmth, same favourite person.", 
    rot: 0 
  },
  { 
    src: "/w003.png", 
    caption: "Mossy walls behind you, sunshine all over your smile.", 
    rot: 0 
  },
  { 
    src: "/w004.png", 
    caption: "A night in, golden hour in your eyes.", 
    rot: 5 
  },
  { 
    src: "/w005.png", 
    caption: "Hand in hand – the only headline I needed that day.", 
    rot: 0 
  },
  { 
    src: "/w006.png", 
    caption: "Under the bougainvillea arch – pink petals, your bright...", 
    rot: 0 
  }
];
  const [photos, setPhotos] = useState(initial);
  const [open, setOpen] = useState<number | null>(null);

  const update = (i: number, caption: string) =>
    setPhotos((p) => p.map((x, idx) => (idx === i ? { ...x, caption } : x)));

  return (
    <Section className="bg-blush-gradient overflow-hidden">
      <Petals count={10} />
      <FadeUp className="relative z-10 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-rose-deep/80">Chapter Two</p>
        <h2 className="mt-2 font-display text-4xl text-foreground sm:text-5xl">
          Our beautiful <span className="text-gradient-rose italic">memories</span>
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
          Tap a polaroid to see it bigger. Swipe through. Edit the captions — they’re yours too.
        </p>
      </FadeUp>

      <div className="relative z-10 mt-8 grid w-full max-w-md grid-cols-2 gap-4 sm:max-w-2xl sm:grid-cols-3">
        {photos.map((p, i) => (
          <PolaroidCard key={i} photo={p} index={i} onOpen={() => setOpen(i)} />
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <Lightbox
            photos={photos}
            index={open}
            onClose={() => setOpen(null)}
            onChange={setOpen}
            onCaption={update}
          />
        )}
      </AnimatePresence>
    </Section>
  );
}

function PolaroidCard({
  photo, index, onOpen,
}: { photo: Photo; index: number; onOpen: () => void }) {
  const [burst, setBurst] = useState(0);
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 30, rotate: photo.rot }}
      whileInView={{ opacity: 1, y: 0, rotate: photo.rot }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 1.04, rotate: photo.rot + (index % 2 ? 2 : -2) }}
      whileHover={{ scale: 1.03, rotate: photo.rot * 0.4 }}
      onClick={() => {
        haptic(15);
        setBurst((b) => b + 1);
        onOpen();
      }}
      className="relative aspect-[3/4] rounded-2xl bg-white p-2 pb-6 text-left shadow-[0_10px_30px_-12px_rgba(123,30,61,0.35)] ring-1 ring-black/5 transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(123,30,61,0.45)]"
      style={{ transformOrigin: "center" }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-xl bg-muted">
        <img
          src={photo.src}
          alt={`Memory ${index + 1}`}
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
          decoding="async"
        />
        <span className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-white/40" />
      </div>
      <span className="absolute inset-x-2 bottom-1 truncate text-center font-display text-[11px] italic text-foreground/60">
        {photo.caption.split(" — ")[0] || `Memory ${index + 1}`}
      </span>

      {/* Hearts burst */}
      <AnimatePresence>
        {Array.from({ length: 6 }).map((_, h) => (
          <motion.span
            key={`${burst}-${h}`}
            initial={{ opacity: 0, y: 0, x: 0, scale: 0.6 }}
            animate={{
              opacity: [0, 1, 0],
              y: -60 - Math.random() * 40,
              x: (Math.random() - 0.5) * 60,
              scale: [0.6, 1.1, 0.9],
            }}
            transition={{ duration: 1.2, delay: h * 0.05 }}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-rose-deep"
          >
            <Heart className="h-4 w-4 fill-current" />
          </motion.span>
        ))}
      </AnimatePresence>
    </motion.button>
  );
}

function Lightbox({
  photos, index, onClose, onChange, onCaption,
}: {
  photos: Photo[];
  index: number;
  onClose: () => void;
  onChange: (i: number) => void;
  onCaption: (i: number, c: string) => void;
}) {
  const photo = photos[index];
  const [editing, setEditing] = useState(false);
  const [scale, setScale] = useState(1);

  const next = () => onChange((index + 1) % photos.length);
  const prev = () => onChange((index - 1 + photos.length) % photos.length);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > 120) return onClose();
    if (info.offset.x < -80) return next();
    if (info.offset.x > 80) return prev();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-50 flex flex-col bg-black/85 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between px-4 pt-[max(env(safe-area-inset-top),1rem)] text-white/90">
        <span className="text-xs tracking-widest">{index + 1} / {photos.length}</span>
        <button
          onClick={onClose}
          className="grid h-10 w-10 place-items-center rounded-full bg-white/10 backdrop-blur"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <motion.div
        key={index}
        className="relative flex flex-1 items-center justify-center overflow-hidden px-4"
        drag
        dragElastic={0.2}
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        onDragEnd={handleDragEnd}
        onDoubleClick={() => setScale((s) => (s === 1 ? 2 : 1))}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.img
          src={photo.src}
          alt={photo.caption}
          className="max-h-full max-w-full select-none rounded-xl object-contain shadow-2xl"
          style={{ scale }}
          animate={{ scale }}
          transition={{ type: "spring", stiffness: 200, damping: 22 }}
          draggable={false}
        />
      </motion.div>

      <div className="flex items-center justify-between gap-3 px-4 pb-[max(env(safe-area-inset-bottom),1rem)] pt-3">
        <button
          onClick={prev}
          className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur"
          aria-label="Previous"
        ><ArrowLeft className="h-5 w-5" /></button>

        <div className="flex-1">
          {editing ? (
            <input
              autoFocus
              defaultValue={photo.caption}
              onBlur={(e) => { onCaption(index, e.target.value); setEditing(false); }}
              onKeyDown={(e) => {
                if (e.key === "Enter") { onCaption(index, (e.target as HTMLInputElement).value); setEditing(false); }
              }}
              className="w-full rounded-full bg-white/10 px-4 py-2 text-center text-sm text-white outline-none ring-1 ring-white/20 backdrop-blur"
            />
          ) : (
            <button
              onClick={() => setEditing(true)}
              className="block w-full truncate rounded-full bg-white/5 px-4 py-2 text-center font-display text-sm italic text-white/90 ring-1 ring-white/10"
              title="Tap to edit"
            >
              {photo.caption}
            </button>
          )}
        </div>

        <button
          onClick={next}
          className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur"
          aria-label="Next"
        ><ArrowRight className="h-5 w-5" /></button>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Section 3 — Notes
   ──────────────────────────────────────────────────────────────────────── */

const NOTES = [
  "You are my safest place.",
  "You make ordinary days unforgettable.",
  "You are my favourite hello.",
  "You’ve become my definition of home.",
  "You make silence comfortable.",
  "Your smile is still my favourite view.",
  "I admire you more than words can explain.",
  "You’ve made me stronger simply by being beside me.",
  "You’ll always be my peace.",
  "I’ll keep choosing you, every single day.",
];

function NotesSection() {
  return (
    <Section className="bg-blush-gradient overflow-hidden">
      <FloatingParticles count={10} />
      <FadeUp className="relative z-10 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-rose-deep/80">Chapter Three</p>
        <h2 className="mt-2 font-display text-4xl text-foreground sm:text-5xl">
          Things I want you to <span className="text-gradient-rose italic">remember</span>
        </h2>
      </FadeUp>

      <div className="relative z-10 mt-8 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
        {NOTES.map((n, i) => (
          <NoteCard key={i} text={n} index={i} />
        ))}
      </div>
    </Section>
  );
}

function NoteCard({ text, index }: { text: string; index: number }) {
  const [glow, setGlow] = useState(false);
  return (
    <motion.button
      initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.98 }}
      onClick={() => { haptic(10); setGlow(true); setTimeout(() => setGlow(false), 900); }}
      className={`glass relative overflow-hidden rounded-2xl px-5 py-4 text-left transition-all ${
        glow ? "shadow-[0_0_40px_rgba(245,199,110,0.55)] -translate-y-0.5" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-rose-deep/10 text-rose-deep">
          <Heart className="h-3.5 w-3.5 fill-current" />
        </span>
        <p className="font-display text-[15px] italic leading-snug text-foreground/90">{text}</p>
      </div>
      <AnimatePresence>
        {glow && (
          <motion.span
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 2.5, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="pointer-events-none absolute right-4 top-4 h-4 w-4 rounded-full bg-gold/70 blur-md"
          />
        )}
      </AnimatePresence>
    </motion.button>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Section 4 — Cake
   ──────────────────────────────────────────────────────────────────────── */

function CakeSection() {
  const [lit, setLit] = useState(0); // 0..3
  const candles = [0, 1, 2];

  const onTap = () => {
    if (lit >= 3) return;
    haptic(20);
    setLit((l) => l + 1);
    if (lit === 2) {
      // last candle — celebration
      setTimeout(() => {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#A52A4F", "#7B1E3D", "#F5C76E", "#F7B5C5"],
        });
      }, 200);
    }
  };

  return (
    <Section className="bg-blush-gradient overflow-hidden">
      <Sparkles3 count={lit >= 3 ? 28 : 12} />
      <FadeUp className="relative z-10 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-rose-deep/80">Chapter Four</p>
        <h2 className="mt-2 font-display text-4xl text-foreground sm:text-5xl">
          {lit < 3 ? "Touch the cake." : <span className="text-gradient-rose italic">Make a wish, Diamond.</span>}
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground">
          {lit < 3
            ? "Tap to light each candle, one by one."
            : "May every dream hidden inside your heart find its way to reality."}
        </p>
      </FadeUp>

      <motion.button
        onClick={onTap}
        whileTap={{ scale: 0.97 }}
        className="relative z-10 mt-10 select-none"
        aria-label="Light a candle"
      >
        {/* Elegant 3-tier Cake SVG */}
        <svg width="300" height="340" viewBox="0 0 300 340" className="drop-shadow-[0_30px_40px_rgba(123,30,61,0.3)]">
          <defs>
            <linearGradient id="tierBase" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#FFF1F4" />
              <stop offset="55%" stopColor="#F8D5DE" />
              <stop offset="100%" stopColor="#E9B0BF" />
            </linearGradient>
            <linearGradient id="tierMid" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#FBE4EA" />
              <stop offset="100%" stopColor="#D98EA2" />
            </linearGradient>
            <linearGradient id="tierTop" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#F7CFD9" />
              <stop offset="100%" stopColor="#B85070" />
            </linearGradient>
            <linearGradient id="goldTrim" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#F8DC92" />
              <stop offset="50%" stopColor="#F5C76E" />
              <stop offset="100%" stopColor="#B68238" />
            </linearGradient>
            <linearGradient id="plateGrad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#F5C76E" />
              <stop offset="100%" stopColor="#9C7430" />
            </linearGradient>
            <radialGradient id="roseGrad" cx="0.4" cy="0.35" r="0.7">
              <stop offset="0%" stopColor="#FFE0E8" />
              <stop offset="60%" stopColor="#E36A88" />
              <stop offset="100%" stopColor="#7B1E3D" />
            </radialGradient>
            <filter id="cakeShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" />
            </filter>
          </defs>

          {/* Pedestal stand */}
          <ellipse cx="150" cy="322" rx="130" ry="9" fill="#000" opacity="0.12" />
          <ellipse cx="150" cy="316" rx="125" ry="10" fill="url(#plateGrad)" />
          <rect x="138" y="298" width="24" height="18" fill="url(#plateGrad)" />
          <ellipse cx="150" cy="298" rx="55" ry="7" fill="url(#plateGrad)" />

          {/* Bottom tier */}
          <rect x="35" y="220" width="230" height="78" rx="6" fill="url(#tierBase)" />
          {/* Scalloped lace bottom */}
          <g fill="#fff" opacity="0.95">
            {Array.from({ length: 12 }).map((_, i) => (
              <circle key={i} cx={45 + i * 19} cy={296} r="9" />
            ))}
          </g>
          {/* Gold band bottom */}
          <rect x="35" y="282" width="230" height="3" fill="url(#goldTrim)" />
          <rect x="35" y="222" width="230" height="3" fill="url(#goldTrim)" />
          {/* Pearl row */}
          {Array.from({ length: 15 }).map((_, i) => (
            <circle key={i} cx={42 + i * 16} cy={250} r="2.5" fill="#fff" opacity="0.9" />
          ))}
          {/* Vertical quilting lines */}
          {[80, 110, 140, 170, 200, 230].map((x) => (
            <line key={x} x1={x} y1={228} x2={x} y2={278} stroke="#D9A0B0" strokeWidth="0.7" opacity="0.5" strokeDasharray="2 3" />
          ))}

          {/* Middle tier */}
          <rect x="65" y="150" width="170" height="72" rx="5" fill="url(#tierMid)" />
          {/* Drip */}
          <path
            d="M65 168 Q80 180 95 168 Q105 178 118 168 Q130 182 145 168 Q160 180 173 168 Q188 182 200 168 Q215 178 235 168 L235 152 L65 152 Z"
            fill="#7B1E3D" opacity="0.92"
          />
          <rect x="65" y="150" width="170" height="3" fill="url(#goldTrim)" />
          <rect x="65" y="217" width="170" height="3" fill="url(#goldTrim)" />
          {/* Rosettes along middle */}
          {[90, 130, 170, 210].map((x) => (
            <g key={x}>
              <circle cx={x} cy={200} r="6" fill="url(#roseGrad)" />
              <circle cx={x} cy={200} r="2.5" fill="#FFE0E8" opacity="0.8" />
            </g>
          ))}

          {/* Top tier */}
          <rect x="100" y="90" width="100" height="62" rx="4" fill="url(#tierTop)" />
          <path
            d="M100 105 Q115 118 130 105 Q145 120 160 105 Q175 118 190 105 Q198 115 200 110 L200 92 L100 92 Z"
            fill="#fff" opacity="0.92"
          />
          <rect x="100" y="90" width="100" height="3" fill="url(#goldTrim)" />
          <rect x="100" y="147" width="100" height="3" fill="url(#goldTrim)" />
          {/* Pearls on top tier */}
          {Array.from({ length: 8 }).map((_, i) => (
            <circle key={i} cx={108 + i * 12} cy={130} r="2" fill="#fff" opacity="0.95" />
          ))}
          {/* Top crown roses */}
          {[120, 150, 180].map((x) => (
            <g key={x}>
              <circle cx={x} cy={88} r="7" fill="url(#roseGrad)" />
              <path d={`M${x - 8} 90 Q${x} 95 ${x + 8} 90`} stroke="#3d6b3a" strokeWidth="1.5" fill="none" />
            </g>
          ))}

          {/* Candles */}
          {candles.map((i) => {
            const x = 120 + i * 30;
            const isLit = lit > i;
            return (
              <g key={i}>
                {/* candle body — striped */}
                <rect x={x - 3.5} y={50} width="7" height="38" rx="2" fill="#fff" stroke="#A52A4F" strokeWidth="0.8" />
                <line x1={x - 3.5} y1={58} x2={x + 3.5} y2={58} stroke="#E36A88" strokeWidth="1" />
                <line x1={x - 3.5} y1={68} x2={x + 3.5} y2={68} stroke="#E36A88" strokeWidth="1" />
                <line x1={x - 3.5} y1={78} x2={x + 3.5} y2={78} stroke="#E36A88" strokeWidth="1" />
                {/* wick */}
                <line x1={x} y1={50} x2={x} y2={44} stroke="#5a2a1a" strokeWidth="1.2" />
                {isLit && (
                  <g filter="url(#cakeShadow)">
                    {/* outer glow */}
                    <circle cx={x} cy={38} r="22" fill="#F5C76E" opacity="0.18" />
                    <circle cx={x} cy={38} r="14" fill="#F5C76E" opacity="0.28" />
                    {/* flame outer */}
                    <path d={`M${x} 22 Q${x + 6} 32 ${x + 4} 42 Q${x} 50 ${x - 4} 42 Q${x - 6} 32 ${x} 22 Z`} fill="#F39A3B">
                      <animate attributeName="opacity" values="0.85;1;0.85" dur="0.9s" repeatCount="indefinite" />
                    </path>
                    {/* flame inner */}
                    <path d={`M${x} 28 Q${x + 3} 35 ${x + 2} 41 Q${x} 46 ${x - 2} 41 Q${x - 3} 35 ${x} 28 Z`} fill="#FFE08A">
                      <animate attributeName="d"
                        values={`M${x} 28 Q${x + 3} 35 ${x + 2} 41 Q${x} 46 ${x - 2} 41 Q${x - 3} 35 ${x} 28 Z;M${x} 30 Q${x + 2} 36 ${x + 1.5} 41 Q${x} 45 ${x - 1.5} 41 Q${x - 2} 36 ${x} 30 Z;M${x} 28 Q${x + 3} 35 ${x + 2} 41 Q${x} 46 ${x - 2} 41 Q${x - 3} 35 ${x} 28 Z`}
                        dur="0.7s" repeatCount="indefinite" />
                    </path>
                    <ellipse cx={x} cy={40} rx="1.2" ry="2.5" fill="#fff" opacity="0.9" />
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {lit >= 3 && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="pointer-events-none absolute inset-0"
          >
            {Array.from({ length: 10 }).map((_, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 0, x: 0 }}
                animate={{ opacity: [0, 1, 0], y: -100 - Math.random() * 60, x: (Math.random() - 0.5) * 120 }}
                transition={{ duration: 2.2, delay: i * 0.15, repeat: Infinity, repeatDelay: 1 }}
                className="absolute left-1/2 top-10 text-rose-deep"
              >
                <Heart className="h-4 w-4 fill-current" />
              </motion.span>
            ))}
          </motion.div>
        )}
      </motion.button>

      <FadeUp delay={0.2} className="relative z-10 mt-6 text-xs text-muted-foreground">
        {lit}/3 candles glowing
      </FadeUp>
    </Section>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Section 5 — Little Surprises
   ──────────────────────────────────────────────────────────────────────── */

const SURPRISES = [
  { Icon: Heart,    msg: "Every time I think of home, I think of you." },
  { Icon: Mail,     msg: "If I wrote you a letter every day, I’d still run out of pages before words." },
  { Icon: Flower2,  msg: "You bloom even on the days you feel grey — I see it, always." },
  { Icon: Gift,     msg: "The best gift life ever wrapped for me had your name on it." },
  { Icon: Sparkles, msg: "You don’t just shine — you make everything around you shine softer." },
  { Icon: Moon,     msg: "On hard nights, just knowing you exist is enough light." },
  { Icon: Ribbon,   msg: "Tied to you in a knot that time keeps refusing to undo." },
  // 8th uses a heart variant
  { Icon: Heart,    msg: "Whatever version of you shows up today — she is loved." },
];

function SurprisesSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Section className="bg-blush-gradient overflow-hidden">
      <FloatingParticles count={12} />
      <FadeUp className="relative z-10 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-rose-deep/80">Chapter Five</p>
        <h2 className="mt-2 font-display text-4xl text-foreground sm:text-5xl">
          Little <span className="text-gradient-rose italic">surprises</span>
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground">
          Tap any charm. A small thought, kept just for you.
        </p>
      </FadeUp>

      <div className="relative z-10 mt-10 grid w-full max-w-md grid-cols-4 gap-4">
        {SURPRISES.map(({ Icon }, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: i * 0.05, type: "spring", stiffness: 180, damping: 15 }}
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.06, rotate: i % 2 ? 4 : -4 }}
            onClick={() => { haptic(12); setOpen(i); }}
            className="glass grid aspect-square place-items-center rounded-full text-rose-deep shadow-[0_8px_24px_-10px_rgba(123,30,61,0.4)]"
            aria-label={`Surprise ${i + 1}`}
          >
            <Icon className="h-6 w-6" />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-black/50 backdrop-blur-md p-6"
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.85, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative max-w-sm rounded-3xl px-7 py-8 text-center"
            >
              <span className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-rose-deep/10 text-rose-deep">
                {(() => { const I = SURPRISES[open].Icon; return <I className="h-6 w-6" />; })()}
              </span>
              <p className="font-display text-lg italic leading-snug text-foreground">
                “{SURPRISES[open].msg}”
              </p>
              <button
                onClick={() => setOpen(null)}
                className="mt-6 rounded-full bg-rose-deep px-5 py-2 text-xs font-medium uppercase tracking-widest text-primary-foreground"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Section 6 — Puzzle + Final message
   ──────────────────────────────────────────────────────────────────────── */

function PuzzleSection() {
  const together = { years: 3, months: 8, days: 18 };
  const targets = ["H", "A", "P", "P", "Y"];
  type Tile = { id: number; letter: string };
  const makePool = (): Tile[] =>
    shuffle(targets.map((l, i) => ({ id: i, letter: l })));

  const [placed, setPlaced] = useState<(Tile | null)[]>(Array(targets.length).fill(null));
  const [pool, setPool] = useState<Tile[]>(() => makePool());
  const [selected, setSelected] = useState<number | null>(null); // tile id selected from pool
  const solved = placed.every((p, i) => p?.letter === targets[i]);
  const celebrated = useRef(false);

  useEffect(() => {
    if (solved && !celebrated.current) {
      celebrated.current = true;
      haptic(40);
      const end = Date.now() + 1200;
      const colors = ["#A52A4F", "#7B1E3D", "#F5C76E", "#F7B5C5", "#ffffff"];
      (function frame() {
        confetti({ particleCount: 6, angle: 60, spread: 70, origin: { x: 0 }, colors });
        confetti({ particleCount: 6, angle: 120, spread: 70, origin: { x: 1 }, colors });
        if (Date.now() < end) requestAnimationFrame(frame);
      })();
    }
  }, [solved]);

  const placeIntoSlot = (slotIdx: number) => {
    if (placed[slotIdx]) {
      // return tile in this slot back to the pool
      const tile = placed[slotIdx]!;
      setPlaced((arr) => arr.map((v, i) => (i === slotIdx ? null : v)));
      setPool((arr) => [...arr, tile]);
      haptic(10);
      return;
    }
    if (selected === null) return;
    const tile = pool.find((t) => t.id === selected);
    if (!tile) return;
    setPlaced((arr) => arr.map((v, i) => (i === slotIdx ? tile : v)));
    setPool((arr) => arr.filter((t) => t.id !== selected));
    setSelected(null);
    haptic(15);
  };

  const reset = () => {
    setPlaced(Array(targets.length).fill(null));
    setPool(makePool());
    setSelected(null);
    celebrated.current = false;
  };

  return (
    <Section className="bg-blush-gradient overflow-hidden">
      <FloatingParticles count={solved ? 30 : 14} />
      <Sparkles3 count={solved ? 24 : 10} />
      <FadeUp className="relative z-10 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-rose-deep/80">Chapter Six</p>
        <h2 className="mt-2 font-display text-4xl text-foreground sm:text-5xl">
          One last <span className="text-gradient-rose italic">little game</span>
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground">
          Tap a letter, then tap a slot to place it. Tap a placed letter to send it back.
        </p>
      </FadeUp>

      {/* Slots */}
      <div className="relative z-10 mt-8 flex gap-2">
        {targets.map((t, i) => {
          const tile = placed[i];
          return (
            <motion.button
              key={i}
              type="button"
              onClick={() => placeIntoSlot(i)}
              whileTap={{ scale: 0.94 }}
              animate={tile ? { scale: [1, 1.12, 1] } : { scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={`grid h-14 w-12 place-items-center rounded-xl border-2 border-dashed text-2xl font-display transition-colors ${
                tile
                  ? "border-rose-deep bg-white text-rose-deep shadow-[0_6px_20px_-8px_rgba(123,30,61,0.4)]"
                  : "border-rose-deep/30 bg-white/40 text-rose-deep/30"
              }`}
            >
              {tile?.letter ?? t}
            </motion.button>
          );
        })}
      </div>

      {/* Pool */}
      <div className="relative z-10 mt-8 flex min-h-[68px] flex-wrap justify-center gap-3">
        <AnimatePresence mode="popLayout">
          {pool.map((tile) => {
            const isSelected = selected === tile.id;
            return (
              <motion.button
                key={tile.id}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{
                  opacity: 1,
                  scale: isSelected ? 1.15 : 1,
                  y: isSelected ? -6 : 0,
                }}
                exit={{ opacity: 0, scale: 0.4 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                onClick={() => {
                  haptic(8);
                  setSelected((s) => (s === tile.id ? null : tile.id));
                }}
                className={`grid h-14 w-12 place-items-center rounded-xl bg-gradient-to-br from-rose-deep to-wine text-2xl font-display text-primary-foreground shadow-lg ${
                  isSelected ? "ring-4 ring-gold/70 shadow-[0_0_30px_rgba(245,199,110,0.6)]" : ""
                }`}
              >
                {tile.letter}
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {solved && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mt-10 w-full max-w-lg"
          >
            <div className="glass rounded-3xl px-6 py-7 text-center">
              <p className="font-display text-2xl text-gradient-rose">
                🎉 Happy Birthday, my Diamond 💎
              </p>
              <p className="mt-4 text-[14.5px] leading-relaxed text-foreground/85">
                Thank you for filling the last <strong className="text-rose-deep">{together.years} years, {together.months} months, and {together.days} days</strong> with
                unforgettable memories, laughter, and love. Every moment with you has become one of my greatest treasures.
              </p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-foreground/85">
                No matter how far apart we are today, I truly believe our distance is only temporary.
                We’ll meet very soon — I’ll be by your side as soon as I complete my A1 German course.
              </p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-foreground/85">
                Until then, keep smiling, keep believing in us, and never forget how deeply you are loved.
              </p>
              <p className="mt-5 font-display italic text-rose-deep">Happy Birthday once again, my Diamond.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Forever Yours, — <span className="font-display italic text-foreground">Sahid</span> ❤️
              </p>
            </div>
            <button
              onClick={reset}
              className="mx-auto mt-5 block text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-rose-deep"
            >
              ↺ Play again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ──────────────────────────────────────────────────────────────────────────
   Progress rail
   ──────────────────────────────────────────────────────────────────────── */

function ProgressRail({ scrollRef }: { scrollRef: React.RefObject<HTMLDivElement | null> }) {
  const { scrollYProgress } = useScroll({ container: scrollRef });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <div className="pointer-events-none fixed right-3 top-1/2 z-40 h-40 w-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-rose-deep/15">
      <motion.div style={{ height }} className="w-full rounded-full bg-gradient-to-b from-rose-deep to-gold" />
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Page
   ──────────────────────────────────────────────────────────────────────── */

function BirthdayPage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  return (
    <main className="h-[100svh] w-full overflow-hidden bg-background text-foreground">
      <div
        ref={scrollRef}
        className="snap-y-section no-scrollbar h-full w-full overflow-y-scroll"
      >
        <HeroSection />
        <GallerySection />
        <NotesSection />
        <CakeSection />
        <SurprisesSection />
        <PuzzleSection />
      </div>
      <ProgressRail scrollRef={scrollRef} />
    </main>
  );
}
