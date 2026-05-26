import { motion } from "motion/react";
import {
  CONVICTION,
  METHOD_STEPS,
  VISION_CARDS,
} from "@/data/content";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CocoamSymbol, CocoamWatermark } from "@/components/ui/Logo";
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

const APPROACH_TAGS = ["Off-market", "Club-deals", "100% opérationnels"] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 110, damping: 16 },
  },
};

type Step = (typeof METHOD_STEPS)[number];

function StepCard({ step, className }: { step: Step; className?: string }) {
  return (
    <Card
      className={cn(
        "group flex h-full flex-col border-cocoam-beige/70 bg-cocoam-beige/20 transition-all duration-300 hover:-translate-y-0.5 hover:border-cocoam-red/20 hover:bg-cocoam-beige/35 hover:shadow-md",
        className,
      )}
    >
      <CardHeader className="p-5 pb-2 md:p-6">
        <span className="text-[10px] font-bold tracking-[0.24em] text-cocoam-red/45">
          {step.number}
        </span>
        <CardTitle className="mt-2 text-lg uppercase leading-[1.1] tracking-tight text-cocoam-dark md:text-xl">
          {step.headline}
        </CardTitle>
        <CardDescription className="mt-2 text-sm">{step.description}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto flex items-center gap-2 px-5 pb-5 md:px-6 md:pb-6">
        <CocoamSymbol size={14} />
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-cocoam-red">
          {step.title}
        </span>
      </CardContent>
    </Card>
  );
}

function ConvictionCard() {
  return (
    <Card className="relative h-full min-h-[220px] overflow-hidden border-cocoam-beige/70 bg-cocoam-cream">
      <CocoamWatermark className="right-0 top-1/2 -translate-y-1/2 opacity-[0.35]" />
      <CardContent className="relative flex h-full flex-col justify-center p-6 md:p-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-cocoam-red">
          {CONVICTION.eyebrow}
        </p>
        <p className="mt-4 max-w-2xl text-xl font-bold leading-snug text-cocoam-dark md:text-2xl lg:text-[1.65rem]">
          {CONVICTION.text}
        </p>
      </CardContent>
    </Card>
  );
}

function ApproachTagsCard() {
  return (
    <Card className="h-full min-h-[220px] border-cocoam-beige/70 bg-cocoam-beige/25">
      <CardContent className="flex h-full flex-col justify-center gap-3 p-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-cocoam-red">
          Notre approche
        </p>
        {APPROACH_TAGS.map((tag, i) => (
          <Badge key={tag} variant={i === 1 ? "default" : "outline"} className="w-fit">
            {tag}
          </Badge>
        ))}
        <div className="mt-4 flex -space-x-2">
          {TEAM_AVATARS.map((src) => (
            <img
              key={src}
              src={src}
              alt=""
              className="h-9 w-9 rounded-full border-2 border-cocoam-cream object-cover object-top shadow-sm"
              loading="lazy"
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function MainGererCard() {
  const gerer = METHOD_STEPS[2];

  return (
    <Card className="relative h-full min-h-[22rem] overflow-hidden border-cocoam-beige/70 md:min-h-full">
      <img
        src={BENTO_IMAGES.lac}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-cocoam-dark/80 via-cocoam-dark/25 to-cocoam-dark/10" />
      <div className="absolute left-4 top-4 rounded-sm border border-cocoam-cream/20 bg-cocoam-cream/92 px-4 py-3 backdrop-blur-sm md:left-5 md:top-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-cocoam-red">
          {gerer.number} — {gerer.title}
        </p>
        <p className="mt-1 max-w-[12rem] text-sm font-bold leading-snug text-cocoam-dark">
          {gerer.headline}
        </p>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
        <p className="max-w-md text-sm leading-relaxed text-cocoam-cream/90">{gerer.detail}</p>
        <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-cocoam-cream/70">
          Alpes · Atlantique · Île-de-France
        </p>
      </div>
    </Card>
  );
}

function StructurerImageCard() {
  const structurer = METHOD_STEPS[1];

  return (
    <Card className="relative h-full min-h-[200px] overflow-hidden border-cocoam-beige/70">
      <img
        src={BENTO_IMAGES.versailles}
        alt=""
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-cocoam-dark/85 via-cocoam-dark/30 to-transparent" />
      <CardContent className="relative flex h-full min-h-[200px] flex-col justify-end p-5">
        <span className="text-[10px] font-bold tracking-[0.22em] text-white/80">
          {structurer.number}
        </span>
        <h3 className="mt-1 text-base font-bold uppercase leading-tight text-white md:text-lg">
          {structurer.headline}
        </h3>
        <p className="mt-1 text-xs text-white/90">
          Versailles · 4 actifs au portefeuille
        </p>
        <div className="mt-3 flex items-center gap-2">
          <CocoamSymbol size={12} className="brightness-0 invert" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-white">
            {structurer.title}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

function PresiderImageCard() {
  const presider = METHOD_STEPS[3];

  return (
    <Card className="relative h-full min-h-[200px] overflow-hidden border-cocoam-beige/70">
      <img
        src={BENTO_IMAGES.seminaires}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-cocoam-dark/88 via-cocoam-dark/45 to-cocoam-dark/15" />
      <CardContent className="relative flex h-full min-h-[200px] flex-col justify-end p-5">
        <span className="text-[10px] font-bold tracking-[0.22em] text-cocoam-cream/75">
          {presider.number}
        </span>
        <CardTitle className="mt-1 text-base uppercase leading-tight text-cocoam-cream md:text-lg">
          {presider.headline}
        </CardTitle>
        <CardDescription className="mt-1 line-clamp-2 text-xs text-cocoam-cream/80">
          {presider.description}
        </CardDescription>
      </CardContent>
    </Card>
  );
}

function ChainStatCard() {
  return (
    <Card className="relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden border-cocoam-red/20 bg-cocoam-beige/45">
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage: "radial-gradient(#a31920 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />
      <CardContent className="relative flex flex-1 flex-col justify-between p-5 md:p-6">
        <CocoamSymbol size={28} />
        <div>
          <p className="text-5xl font-bold tracking-tight text-cocoam-red md:text-6xl">4</p>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-cocoam-dark/50">
            étapes · toute la chaîne de valeur
          </p>
          <CardDescription className="mt-3 text-sm leading-relaxed">
            De la détection off-market à la gouvernance du club-deal — une équipe unique, en contact
            direct avec les opérationnels.
          </CardDescription>
        </div>
        <div className="mt-5 grid grid-cols-4 gap-1.5">
          {METHOD_STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-sm border border-cocoam-beige bg-cocoam-cream/80 px-1 py-2 text-center"
              title={step.title}
            >
              <p className="text-[9px] font-bold text-cocoam-red">{step.number}</p>
              <p className="mt-0.5 text-[8px] font-semibold uppercase leading-tight text-cocoam-dark/70">
                {step.title}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function VisionPillarCard({
  title,
  description,
  index,
}: {
  title: string;
  description: string;
  index: number;
}) {
  return (
    <Card className="group h-full overflow-hidden border-cocoam-beige/70 bg-cocoam-cream/90 transition-all duration-500 hover:-translate-y-1.5 hover:border-cocoam-red/25 hover:shadow-lg hover:shadow-cocoam-red/5">
      <div className="h-1 w-full bg-gradient-to-r from-cocoam-red/80 via-cocoam-red/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <CardContent className="flex h-full flex-col p-5 md:p-6">
        <span className="text-[10px] font-bold tabular-nums tracking-[0.24em] text-cocoam-red/40">
          {String(index + 1).padStart(2, "0")}
        </span>
        <CardTitle className="mt-3 text-base leading-snug text-cocoam-dark transition-colors group-hover:text-cocoam-red md:text-lg">
          {title}
        </CardTitle>
        <CardDescription className="mt-2 flex-1 text-sm leading-relaxed">{description}</CardDescription>
        <div className="mt-4 border-t border-cocoam-beige/70 pt-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-cocoam-red/70">
            Pilier {index + 1}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

export function MethodBento() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-4 md:grid-cols-12 md:gap-5"
    >
      <motion.div variants={itemVariants} className="md:col-span-8">
        <ConvictionCard />
      </motion.div>

      <motion.div variants={itemVariants} className="md:col-span-4">
        <ApproachTagsCard />
      </motion.div>

      <motion.div variants={itemVariants} className="md:col-span-4 md:row-start-2">
        <StepCard step={METHOD_STEPS[0]} />
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="md:col-span-4 md:col-start-5 md:row-span-2 md:row-start-2"
      >
        <MainGererCard />
      </motion.div>

      <motion.div variants={itemVariants} className="md:col-span-4 md:col-start-9 md:row-start-2">
        <PresiderImageCard />
      </motion.div>

      <motion.div variants={itemVariants} className="md:col-span-4 md:row-start-3">
        <StructurerImageCard />
      </motion.div>

      <motion.div variants={itemVariants} className="md:col-span-4 md:col-start-9 md:row-start-3">
        <ChainStatCard />
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-12 md:row-start-4 md:grid-cols-4 md:gap-5"
      >
        {VISION_CARDS.map((card, index) => (
          <VisionPillarCard
            key={card.title}
            title={card.title}
            description={card.description}
            index={index}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}

export default MethodBento;
