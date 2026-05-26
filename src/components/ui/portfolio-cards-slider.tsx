import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { animate, motion, useMotionValue } from "motion/react";
import type { PortfolioShowcaseItem } from "@/data/content";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { cn } from "@/lib/utils";

function ChevronLeftIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PortfolioSliderCard({
  item,
  stacked = false,
}: {
  item: PortfolioShowcaseItem;
  stacked?: boolean;
}) {
  const categoryLabel = item.badge ?? (item.category === "pipe" ? "Pipe" : "Portefeuille");

  const card = (
    <motion.div
      className={cn(
        "shrink-0",
        stacked ? "h-auto min-h-[380px] w-full" : "h-[380px] w-[min(82vw,300px)] sm:w-[300px]",
      )}
      whileHover={stacked ? undefined : { y: -8, transition: { duration: 0.28 } }}
    >
      <Card className="group relative flex h-full flex-col overflow-hidden rounded-sm border-cocoam-beige/80 bg-cocoam-cream/90 shadow-sm transition-all duration-500 hover:border-cocoam-red/30 hover:shadow-xl hover:shadow-cocoam-red/5">
        <div className="relative h-44 overflow-hidden">
          <OptimizedImage
            src={item.image}
            alt={item.name}
            width={600}
            height={375}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 640px) 82vw, 300px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cocoam-dark/70 via-cocoam-dark/15 to-transparent" />

          <div className="absolute left-3 top-3">
            <Badge
              variant={item.category === "pipe" ? "default" : "outline"}
              className="border-cocoam-cream/20 bg-cocoam-cream/85 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm"
            >
              {categoryLabel}
            </Badge>
          </div>

          <div className="absolute inset-0 flex items-center justify-center bg-cocoam-dark/15 opacity-0 backdrop-blur-[1px] transition-opacity duration-300 group-hover:opacity-100">
            {item.href ? (
              <span className="rounded-sm bg-cocoam-cream/95 px-4 py-2 text-xs font-bold text-cocoam-dark shadow-lg">
                Voir le projet
              </span>
            ) : (
              <span className="rounded-sm bg-cocoam-cream/95 px-4 py-2 text-xs font-bold text-cocoam-dark shadow-lg">
                En savoir plus
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div className="space-y-2">
            <h3 className="text-lg font-bold leading-tight tracking-tight text-cocoam-dark transition-colors group-hover:text-cocoam-red">
              {item.name}
            </h3>
            <p className="line-clamp-3 text-sm leading-relaxed text-cocoam-dark/60">{item.subtitle}</p>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-cocoam-beige/80 pt-4">
            <div className="flex items-center gap-1.5 text-xs font-medium text-cocoam-dark/50">
              <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-cocoam-red/70" />
              <span className="truncate">{item.subtitle.split("·")[0]?.trim() ?? item.subtitle}</span>
            </div>
            {item.href && (
              <span className="text-[11px] font-bold text-cocoam-red opacity-0 transition-opacity group-hover:opacity-100">
                →
              </span>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );

  if (item.href) {
    return (
      <Link to={item.href} className="block shrink-0">
        {card}
      </Link>
    );
  }

  return card;
}

export function PortfolioCardsSlider({
  items,
  className,
}: {
  items: readonly PortfolioShowcaseItem[];
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const x = useMotionValue(0);

  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        setWidth(Math.max(0, containerRef.current.scrollWidth - containerRef.current.offsetWidth));
      }
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [items.length]);

  const scrollTo = (direction: "left" | "right") => {
    const currentX = x.get();
    const containerWidth = containerRef.current?.offsetWidth ?? 0;
    const scrollAmount = containerWidth * 0.75;
    let newX = direction === "left" ? currentX + scrollAmount : currentX - scrollAmount;
    newX = Math.max(Math.min(newX, 0), -width);

    animate(x, newX, { type: "spring", stiffness: 300, damping: 30, mass: 1 });
  };

  if (items.length === 0) return null;

  return (
    <>
      <div className={cn("flex flex-col gap-4 md:hidden", className)}>
        {items.map((item) => (
          <PortfolioSliderCard key={item.id} item={item} stacked />
        ))}
      </div>

      <div className={cn("group/slider relative hidden md:block", className)}>
        {items.length > 1 && (
          <>
            <div className="pointer-events-none absolute inset-y-0 left-0 z-20 flex items-center opacity-0 transition-opacity duration-300 group-hover/slider:pointer-events-auto group-hover/slider:opacity-100">
              <button
                type="button"
                onClick={() => scrollTo("left")}
                className="pointer-events-auto ml-1 flex h-10 w-10 items-center justify-center rounded-full border border-cocoam-beige/80 bg-cocoam-cream/90 shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:border-cocoam-red/25 active:scale-95"
                aria-label="Faire défiler vers la gauche"
              >
                <ChevronLeftIcon className="h-5 w-5 text-cocoam-dark" />
              </button>
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 z-20 flex items-center opacity-0 transition-opacity duration-300 group-hover/slider:pointer-events-auto group-hover/slider:opacity-100">
              <button
                type="button"
                onClick={() => scrollTo("right")}
                className="pointer-events-auto mr-1 flex h-10 w-10 items-center justify-center rounded-full border border-cocoam-beige/80 bg-cocoam-cream/90 shadow-md backdrop-blur-sm transition-all hover:scale-105 hover:border-cocoam-red/25 active:scale-95"
                aria-label="Faire défiler vers la droite"
              >
                <ChevronRightIcon className="h-5 w-5 text-cocoam-dark" />
              </button>
            </div>
          </>
        )}

        <motion.div
          ref={containerRef}
          className="-mx-1 cursor-grab overflow-hidden px-1 py-2 active:cursor-grabbing"
          whileTap={{ cursor: "grabbing" }}
        >
          <motion.div
            drag="x"
            dragConstraints={{ right: 0, left: -width }}
            dragElastic={0.08}
            dragListener={width > 0}
            style={{ x, touchAction: "pan-y pinch-zoom" }}
            className="flex gap-5"
          >
            {items.map((item) => (
              <PortfolioSliderCard key={item.id} item={item} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}

export default PortfolioCardsSlider;
