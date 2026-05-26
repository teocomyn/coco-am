import type { ReactNode } from "react";
import { motion } from "motion/react";
import {
  CONVICTION,
  METHOD_APPROACH,
  METHOD_STEPS,
  VISION_CARDS,
} from "@/data/content";
import { CocoamSymbol } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const BENTO_IMAGES = {
  lac: "/images/bento/lac-annecy.webp",
  versailles: "/images/bento/versailles.webp",
  seminaires: "/images/bento/seminaires.webp",
} as const;

const TEAM_AVATARS = [
  "/images/team/francois-comyn.webp",
  "/images/team/elise-comyn.webp",
  "/images/team/sarah-aussant.webp",
  "/images/team/violette-duquesne.webp",
] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.03 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 18 },
  },
};

type Step = (typeof METHOD_STEPS)[number];

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-cocoam-red/80">
      {children}
    </p>
  );
}

function MethodIntroBand() {
  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-14 lg:gap-20">
      <div className="space-y-6 md:space-y-8">
        <Eyebrow>{CONVICTION.eyebrow}</Eyebrow>
        <blockquote className="max-w-2xl text-[1.35rem] font-bold leading-[1.5] tracking-tight text-cocoam-dark sm:text-[1.5rem] md:text-[1.65rem] md:leading-[1.45] lg:text-[1.85rem] lg:leading-[1.4]">
          {CONVICTION.text}
        </blockquote>
        <p className="max-w-lg text-sm leading-relaxed text-cocoam-dark/50 md:text-[15px]">
          {CONVICTION.kicker}
        </p>
      </div>

      <div className="space-y-8 md:border-l md:border-cocoam-beige/80 md:pl-10 lg:pl-14">
        <Eyebrow>{METHOD_APPROACH.eyebrow}</Eyebrow>

        <ul className="space-y-5">
          {METHOD_APPROACH.items.map((item) => (
            <li key={item.label} className="group">
              <div className="flex items-baseline gap-3">
                <span
                  className={cn(
                    "text-sm font-bold tracking-tight md:text-base",
                    "highlight" in item && item.highlight ? "text-cocoam-red" : "text-cocoam-dark",
                  )}
                >
                  {item.label}
                </span>
                {"highlight" in item && item.highlight && (
                  <span className="hidden h-1.5 w-1.5 rounded-full bg-cocoam-red md:inline-block" />
                )}
              </div>
              <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-cocoam-dark/55">
                {item.note}
              </p>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-4 border-t border-cocoam-beige/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[14rem] text-xs leading-relaxed text-cocoam-dark/50">
            {METHOD_APPROACH.teamLine}
          </p>
          <div className="flex -space-x-2">
            {TEAM_AVATARS.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                className="h-10 w-10 rounded-full border-2 border-cocoam-cream object-cover object-top"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StepPanel({ step }: { step: Step }) {
  return (
    <div className="flex h-full flex-col justify-between py-2 md:py-4">
      <span className="text-sm font-bold tabular-nums text-cocoam-red/25">{step.number}</span>
      <div className="mt-6 md:mt-8">
        <h3 className="text-lg font-bold leading-snug text-cocoam-dark md:text-xl">{step.headline}</h3>
        <p className="mt-3 text-sm leading-relaxed text-cocoam-dark/60 md:text-[15px]">
          {step.description}
        </p>
      </div>
      <p className="mt-8 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-cocoam-red/70">
        <CocoamSymbol size={12} />
        {step.title}
      </p>
    </div>
  );
}

function ImagePanel({
  image,
  step,
  caption,
  className,
}: {
  image: string;
  step: Step;
  caption?: string | null;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative min-h-[15rem] overflow-hidden rounded-xl md:min-h-[18rem] lg:min-h-full",
        className,
      )}
    >
      <img
        src={image}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-cocoam-dark/75 via-cocoam-dark/20 to-cocoam-dark/5" />

      <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
        <span className="text-[10px] font-bold tracking-[0.24em] text-white/70">{step.number}</span>
        <h3 className="mt-2 text-lg font-bold leading-snug text-white md:text-xl">{step.headline}</h3>
        {caption && (
          <p className="mt-2 text-xs leading-relaxed text-white/80">{caption}</p>
        )}
        {!caption && step.description && (
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/85">{step.description}</p>
        )}
      </div>
    </div>
  );
}

function HeroImagePanel() {
  const gerer = METHOD_STEPS[2];

  return (
    <div className="group relative min-h-[20rem] overflow-hidden rounded-xl md:min-h-[26rem] lg:min-h-full">
      <img
        src={BENTO_IMAGES.lac}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-cocoam-dark/80 via-cocoam-dark/15 to-transparent" />

      <div className="absolute left-5 top-5 md:left-7 md:top-7">
        <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-white/70">
          {gerer.number} · {gerer.title}
        </p>
        <p className="mt-2 max-w-[11rem] text-base font-bold leading-snug text-white md:text-lg">
          {gerer.headline}
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 md:p-8">
        <p className="max-w-sm text-sm leading-relaxed text-white/90 md:text-[15px]">{gerer.detail}</p>
        {gerer.caption && (
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
            {gerer.caption}
          </p>
        )}
      </div>
    </div>
  );
}

function ChainPanel() {
  return (
    <div className="flex h-full flex-col justify-between py-2 md:py-4">
      <div>
        <p className="text-5xl font-bold tracking-tight text-cocoam-red md:text-6xl">4</p>
        <p className="mt-2 text-sm font-bold text-cocoam-dark md:text-base">étapes, une seule équipe</p>
        <p className="mt-4 max-w-xs text-sm leading-relaxed text-cocoam-dark/55">
          De la première piste à la gouvernance du deal, sans rupture, sans intermédiaire.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 md:mt-10">
        {METHOD_STEPS.map((step) => (
          <span
            key={step.number}
            className="text-[11px] font-semibold uppercase tracking-wider text-cocoam-dark/45"
          >
            <span className="text-cocoam-red/60">{step.number}</span> {step.title}
          </span>
        ))}
      </div>
    </div>
  );
}

function VisionPillar({ title, description }: { title: string; description: string }) {
  return (
    <article className="space-y-3 py-2 md:py-4">
      <h3 className="text-base font-bold leading-snug text-cocoam-dark md:text-lg">{title}</h3>
      <p className="text-sm leading-relaxed text-cocoam-dark/55 md:text-[15px]">{description}</p>
    </article>
  );
}

export function MethodBento() {
  const sourcer = METHOD_STEPS[0];
  const structurer = METHOD_STEPS[1];
  const presider = METHOD_STEPS[3];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="space-y-14 md:space-y-20 lg:space-y-24"
    >
      <motion.div variants={itemVariants}>
        <MethodIntroBand />
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="grid gap-10 md:grid-cols-12 md:gap-x-8 md:gap-y-12 lg:gap-x-10"
      >
        <div className="md:col-span-4 md:row-start-1">
          <StepPanel step={sourcer} />
        </div>

        <div className="md:col-span-4 md:col-start-5 md:row-span-2 md:row-start-1">
          <HeroImagePanel />
        </div>

        <div className="md:col-span-4 md:col-start-9 md:row-start-1">
          <ImagePanel image={BENTO_IMAGES.seminaires} step={presider} />
        </div>

        <div className="md:col-span-4 md:row-start-2">
          <ImagePanel
            image={BENTO_IMAGES.versailles}
            step={structurer}
            caption={structurer.caption}
          />
        </div>

        <div className="md:col-span-4 md:col-start-9 md:row-start-2">
          <ChainPanel />
        </div>
      </motion.div>

      <motion.div variants={itemVariants}>
        <div className="border-t border-cocoam-beige/70 pt-10 md:pt-14">
          <Eyebrow>Ce en quoi nous croyons</Eyebrow>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            {VISION_CARDS.map((card) => (
              <VisionPillar key={card.title} title={card.title} description={card.description} />
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default MethodBento;
