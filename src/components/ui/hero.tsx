import { motion, useReducedMotion } from "motion/react";
import {
  HERO_CONTENT,
  HERO_FLOATING_CARDS,
  HERO_HEADLINE,
  CTA_LABEL,
  CTA_LABEL_SHORT,
} from "@/data/content";
import { Button } from "@/components/ui/Button";
import { CocoamSymbol } from "@/components/ui/Logo";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

function FloatingCard({
  card,
  index,
  reducedMotion,
  compact = false,
  className = "",
  desktop = false,
}: {
  card: (typeof HERO_FLOATING_CARDS)[number];
  index: number;
  reducedMotion: boolean;
  compact?: boolean;
  className?: string;
  desktop?: boolean;
}) {
  const rotation = compact ? 0 : card.rotation;

  return (
    <motion.a
      href={card.href}
      initial={{
        opacity: 0,
        y: compact ? 12 : 40,
        x: desktop ? (index === 0 ? -48 : 48) : 0,
        rotate: rotation,
      }}
      animate={{ opacity: 1, y: 0, x: 0, rotate: rotation }}
      transition={{
        duration: 0.85,
        delay: 0.5 + index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        compact
          ? undefined
          : { rotate: 0, scale: 1.04, transition: { duration: 0.35 } }
      }
      className={`group block w-full pointer-events-auto ${
        compact
          ? "max-w-none shrink-0 snap-start"
          : desktop
            ? "w-full max-w-[10.5rem]"
            : "max-w-[13rem]"
      } ${className}`}
    >
      <motion.div
        animate={reducedMotion || compact ? undefined : { y: [0, -14, 0] }}
        transition={{
          duration: 6 + index * 0.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.8,
        }}
        className={`overflow-hidden rounded-sm border bg-cocoam-cream transition-all duration-500 ${
          desktop
            ? "border-cocoam-beige/80 shadow-md shadow-cocoam-dark/5 group-hover:shadow-lg"
            : "border-cocoam-beige/80 shadow-md shadow-cocoam-dark/5 hover:shadow-lg"
        }`}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <OptimizedImage
            src={card.image}
            alt={card.title}
            width={400}
            height={300}
            priority={index === 0}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1280px) 82vw, 300px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cocoam-dark/25 via-transparent to-transparent opacity-60" />
          <span className="absolute left-3 top-3 rounded-sm bg-cocoam-red px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-cocoam-cream">
            {card.badge}
          </span>
        </div>
        <div className={`border-t border-cocoam-beige/60 bg-cocoam-cream ${desktop ? "p-3" : "p-3 sm:p-4"}`}>
          <p className={`font-bold text-cocoam-dark ${desktop ? "text-xs" : "text-sm"}`}>
            {card.title}
          </p>
          <p className="mt-1 text-xs font-medium tracking-wide text-cocoam-dark/50 uppercase">
            {card.location}
          </p>
        </div>
      </motion.div>
    </motion.a>
  );
}

function CircularBadge({
  reducedMotion,
  className = "",
  size = "md",
}: {
  reducedMotion: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const dimensions =
    size === "sm" ? "h-24 w-24" : size === "lg" ? "h-36 w-36" : "h-28 w-28 lg:h-32 lg:w-32";

  return (
    <motion.a
      href="/contact"
      initial={{ opacity: 0, scale: 0.85, rotate: -12 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.7, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06 }}
      className={`inline-flex pointer-events-auto ${className}`}
    >
      <div
        className={`relative flex ${dimensions} items-center justify-center rounded-full border-2 border-cocoam-beige/80 bg-cocoam-cream/90 shadow-[0_12px_40px_-8px_rgba(163,25,32,0.15)] backdrop-blur-sm`}
      >
        <div
          className={`absolute inset-1.5 ${reducedMotion ? "" : "animate-[spin_22s_linear_infinite]"}`}
        >
          <svg viewBox="0 0 100 100" className="h-full w-full">
            <path
              id="heroCirclePath"
              d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
              fill="none"
            />
            <text
              className="fill-cocoam-red text-[9px] font-bold uppercase tracking-[0.24em] 2xl:text-[9.5px]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <textPath href="#heroCirclePath" startOffset="0%">
                {HERO_CONTENT.badgeText}
              </textPath>
            </text>
          </svg>
        </div>
        <CocoamSymbol size={size === "lg" ? 40 : size === "sm" ? 28 : 36} className="relative z-10" />
      </div>
    </motion.a>
  );
}

function HeadlineLine({
  line,
  index,
  mobile = false,
}: {
  line: (typeof HERO_HEADLINE)[number];
  index: number;
  mobile?: boolean;
}) {
  const isAccent = line.tone === "accent";

  const sizeClasses = mobile
    ? index === 1
      ? "text-[clamp(1.85rem,8.5vw,2.75rem)] font-bold"
      : index === 0
        ? "text-[clamp(1.65rem,7vw,2.25rem)] font-bold"
        : "text-[clamp(1.1rem,4.8vw,1.65rem)] font-medium leading-snug"
    : index === 1
      ? "text-[clamp(2.25rem,4.5vw,4.25rem)] font-bold"
      : index === 0
        ? "text-[clamp(1.875rem,3.5vw,3.25rem)] font-bold"
        : "text-[clamp(1.375rem,2.5vw,2.25rem)] font-medium text-cocoam-dark/85";

  const alignClasses = mobile
    ? "justify-start"
    : index === 0
      ? "justify-start"
      : index === 1
        ? "justify-center"
        : "justify-end";

  return (
    <motion.div
      initial={{ opacity: 0, y: mobile ? 16 : 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.65,
        delay: 0.15 + index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`flex w-full ${alignClasses}`}
    >
      <span
        className={`leading-[1.08] tracking-tight ${isAccent ? "text-cocoam-red" : "text-cocoam-dark"} ${sizeClasses}`}
      >
        {line.text}
      </span>
    </motion.div>
  );
}

function HeroIntro({
  className = "",
  align = "center",
  desktop = false,
}: {
  className?: string;
  align?: "center" | "left";
  desktop?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: desktop ? 0.75 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`relative z-20 w-full ${
        align === "left" ? "text-left" : "text-center md:text-left"
      } ${className}`}
    >
      <p
        className={`leading-relaxed text-cocoam-dark/70 ${
          desktop ? "max-w-lg text-base leading-relaxed" : "text-[0.95rem] sm:text-base md:text-lg"
        }`}
      >
        {HERO_CONTENT.subtitle}
      </p>
      <div
        className={`mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4 ${
          align === "left" ? "sm:justify-start" : "sm:justify-center md:justify-start"
        }`}
      >
        <Button href="/contact" className="w-full sm:w-auto">
          {desktop ? (
            CTA_LABEL
          ) : (
            <>
              <span className="md:hidden">{CTA_LABEL_SHORT}</span>
              <span className="hidden md:inline">{CTA_LABEL}</span>
            </>
          )}
        </Button>
        <Button
          variant="outline"
          href="#opportunites"
          className="w-full sm:w-auto"
        >
          Découvrir nos opportunités
        </Button>
      </div>
    </motion.div>
  );
}

function DesktopHeroStage({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="mx-auto hidden w-full max-w-6xl py-8 xl:block xl:py-10">
      <div className="grid grid-cols-[10rem_1fr_10rem] items-start gap-6 2xl:grid-cols-[11rem_1fr_11rem] 2xl:gap-10">
        {/* Carte gauche, colonne dédiée, ne chevauche pas le texte */}
        <div className="flex justify-end pt-16">
          <FloatingCard
            card={HERO_FLOATING_CARDS[0]}
            index={0}
            reducedMotion={reducedMotion}
            desktop
          />
        </div>

        {/* Centre : titre + intro */}
        <div className="relative z-20 min-w-0 px-2">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-5 text-[10px] font-bold uppercase tracking-[0.28em] text-cocoam-red"
          >
            Club-deals hôteliers
          </motion.p>

          <div className="space-y-0.5">
            {HERO_HEADLINE.map((line, index) => (
              <HeadlineLine key={line.text} line={line} index={index} />
            ))}
          </div>

          <HeroIntro className="mt-8" align="left" desktop />
        </div>

        {/* Carte droite + badge */}
        <div className="flex flex-col items-start gap-5 pt-8">
          <FloatingCard
            card={HERO_FLOATING_CARDS[1]}
            index={1}
            reducedMotion={reducedMotion}
            desktop
          />
          <CircularBadge reducedMotion={reducedMotion} size="sm" className="ml-2" />
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="section-hero relative flex w-full flex-col overflow-hidden bg-cocoam-cream pt-[calc(var(--spacing-header)+env(safe-area-inset-top)+1.5rem)] sm:pt-[calc(var(--spacing-header)+env(safe-area-inset-top)+2rem)] xl:pt-[calc(var(--spacing-header)+env(safe-area-inset-top)+2.5rem)]">
      {/* Fond atmosphérique desktop */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(232,221,177,0.45),transparent_70%),radial-gradient(circle_at_15%_20%,rgba(163,25,32,0.05),transparent_40%),radial-gradient(circle_at_85%_75%,rgba(163,25,32,0.03),transparent_35%)]" />
      <div className="pointer-events-none absolute inset-0 hidden xl:block bg-[linear-gradient(to_bottom,transparent_0%,transparent_85%,rgba(253,250,240,0.8)_100%)]" />

      <main className="relative z-10 mx-auto w-full max-w-[100rem] flex-1 section-padding-x pb-[var(--spacing-section-join)] sm:pb-[var(--spacing-section-join)] xl:pb-[var(--spacing-section-join)]">
        {/* Mobile & tablette */}
        <div className="space-y-8 xl:hidden">
          <div className="space-y-2">
            {HERO_HEADLINE.map((line, index) => (
              <HeadlineLine key={line.text} line={line} index={index} mobile />
            ))}
          </div>
          <HeroIntro align="left" />
          <div className="-mx-[var(--spacing-inline)] sm:-mx-[var(--spacing-inline)]">
            <div className="flex gap-4 overflow-x-auto section-padding-x pb-1 scrollbar-hide snap-x snap-mandatory">
              {HERO_FLOATING_CARDS.map((card, index) => (
                <FloatingCard
                  key={card.title}
                  card={card}
                  index={index}
                  reducedMotion={!!reducedMotion}
                  compact
                  className="w-[min(82vw,18rem)]"
                />
              ))}
            </div>
            <p className="mt-3 section-padding-x text-xs text-cocoam-dark/45">
              Glissez pour découvrir nos opérations →
            </p>
          </div>
        </div>

        {/* Desktop premium */}
        <DesktopHeroStage reducedMotion={!!reducedMotion} />
      </main>
    </section>
  );
}
