import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export type HalideTopoHeroProps = {
  eyebrow?: string;
  title: string;
  titleLine2?: string;
  badge?: string;
  meta?: readonly { label: string; value: string }[];
  archive?: string;
  tagline?: string;
  backHref?: string;
  backLabel?: string;
  cta?: { label: string; href: string; external?: boolean };
  layers: readonly string[];
  coordinates?: string;
  focalDepth?: string;
  className?: string;
};

export function HalideTopoHero({
  eyebrow = "COCOAM · PIPE",
  title,
  titleLine2,
  badge,
  meta = [],
  archive,
  tagline,
  backHref = "/#opportunites",
  backLabel = "← Opportunités",
  cta,
  layers,
  coordinates = "46.1591° N · 1.1520° W",
  focalDepth = "LA ROCHELLE",
  className,
}: HalideTopoHeroProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const layersRef = useRef<(HTMLDivElement | null)[]>([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduceMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const x = (window.innerWidth / 2 - e.pageX) / 25;
      const y = (window.innerHeight / 2 - e.pageY) / 25;

      canvas.style.transform = `rotateX(${55 + y / 2}deg) rotateZ(${-25 + x / 2}deg)`;

      layersRef.current.forEach((layer, index) => {
        if (!layer) return;
        const depth = (index + 1) * 15;
        const moveX = x * (index + 1) * 0.2;
        const moveY = y * (index + 1) * 0.2;
        layer.style.transform = `translateZ(${depth}px) translate(${moveX}px, ${moveY}px)`;
      });
    };

    canvas.style.opacity = "0";
    canvas.style.transform = "rotateX(90deg) rotateZ(0deg) scale(0.8)";

    const timeout = window.setTimeout(() => {
      canvas.style.transition = "all 2.5s cubic-bezier(0.16, 1, 0.3, 1)";
      canvas.style.opacity = "1";
      canvas.style.transform = "rotateX(55deg) rotateZ(-25deg) scale(1)";
    }, 300);

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.clearTimeout(timeout);
    };
  }, [reduceMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !reduceMotion) return;
    canvas.style.opacity = "1";
    canvas.style.transform = "rotateX(52deg) rotateZ(-22deg) scale(1)";
  }, [reduceMotion]);

  return (
    <section
      className={cn(
        "relative min-h-[100svh] overflow-hidden bg-cocoam-dark text-cocoam-cream",
        className,
      )}
    >
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <filter id="halide-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </svg>

      <div
        className="pointer-events-none fixed inset-0 z-[100] opacity-[0.12]"
        style={{ filter: "url(#halide-grain)" }}
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute inset-0 z-10 grid grid-cols-1 grid-rows-[auto_1fr_auto] p-5 pt-[calc(4.75rem+env(safe-area-inset-top))] md:grid-cols-2 md:p-10 md:pt-[calc(6rem+env(safe-area-inset-top))] lg:p-16">
        <div className="flex items-start justify-between gap-4 md:col-span-2">
          <div>
            {backHref.startsWith("/") && !backHref.startsWith("//") ? (
              <Link
                to={backHref}
                className="pointer-events-auto text-xs font-medium text-cocoam-cream/70 transition-colors hover:text-cocoam-cream"
              >
                {backLabel}
              </Link>
            ) : (
              <a
                href={backHref}
                className="pointer-events-auto text-xs font-medium text-cocoam-cream/70 transition-colors hover:text-cocoam-cream"
              >
                {backLabel}
              </a>
            )}
            <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.32em] text-cocoam-cream/55">
              {eyebrow}
            </p>
          </div>

          <div className="hidden text-right font-mono text-[10px] leading-relaxed text-cocoam-red md:block">
            {meta.length > 0
              ? meta.map((item) => (
                  <div key={item.label}>
                    {item.label}: {item.value}
                  </div>
                ))
              : (
                <>
                  <div>COORD: {coordinates}</div>
                  <div>SECTOR: {focalDepth}</div>
                </>
              )}
          </div>
        </div>

        <div className="flex flex-col justify-center md:col-span-2 md:row-start-2">
          {badge && (
            <span className="pointer-events-auto mb-5 inline-flex w-max rounded-sm bg-cocoam-red px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-cocoam-cream">
              {badge}
            </span>
          )}

          <h1 className="max-w-5xl text-[clamp(2.75rem,11vw,7.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] mix-blend-difference">
            {title}
            {titleLine2 && (
              <>
                <br />
                {titleLine2}
              </>
            )}
          </h1>

          {tagline && (
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-cocoam-cream/75 md:text-base">
              {tagline}
            </p>
          )}
        </div>

        <div className="mt-8 flex flex-col gap-6 self-end md:col-span-2 md:mt-0 md:flex-row md:items-end md:justify-between">
          <div className="font-mono text-[10px] leading-relaxed text-cocoam-cream/50 md:text-xs">
            {archive && <p className="text-cocoam-red/90">{archive}</p>}
            <p className="mt-1 uppercase tracking-wider">Atlantique · Rénovation intégrale · 3★</p>
          </div>

          {cta &&
            (cta.external ? (
              <a
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto inline-flex w-max bg-cocoam-cream px-6 py-3 text-xs font-bold uppercase tracking-wider text-cocoam-dark transition-all hover:-translate-y-1 hover:bg-cocoam-red hover:text-cocoam-cream"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% 70%, 85% 100%, 0 100%)" }}
              >
                {cta.label}
              </a>
            ) : cta.href.startsWith("/") ? (
              <Link
                to={cta.href}
                className="pointer-events-auto inline-flex w-max bg-cocoam-cream px-6 py-3 text-xs font-bold uppercase tracking-wider text-cocoam-dark transition-all hover:-translate-y-1 hover:bg-cocoam-red hover:text-cocoam-cream"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% 70%, 85% 100%, 0 100%)" }}
              >
                {cta.label}
              </Link>
            ) : (
              <a
                href={cta.href}
                className="pointer-events-auto inline-flex w-max bg-cocoam-cream px-6 py-3 text-xs font-bold uppercase tracking-wider text-cocoam-dark transition-all hover:-translate-y-1 hover:bg-cocoam-red hover:text-cocoam-cream"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% 70%, 85% 100%, 0 100%)" }}
              >
                {cta.label}
              </a>
            ))}
        </div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <div
          className="flex h-full w-full items-center justify-center"
          style={{ perspective: reduceMotion ? "none" : "2000px" }}
        >
          <div
            ref={canvasRef}
            className="relative h-[280px] w-[min(92vw,720px)] md:h-[420px] md:w-[800px]"
            style={{
              transformStyle: "preserve-3d",
              transition: reduceMotion ? undefined : "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {layers.map((src, index) => (
              <div
                key={src}
                ref={(el) => {
                  layersRef.current[index] = el;
                }}
                className="absolute inset-0 border border-cocoam-cream/10 bg-cover bg-center transition-transform duration-500 ease-out"
                style={{
                  backgroundImage: `url('${src}')`,
                  filter:
                    index === 0
                      ? "grayscale(1) contrast(1.15) brightness(0.45)"
                      : index === 1
                        ? "grayscale(1) contrast(1.1) brightness(0.65)"
                        : "grayscale(1) contrast(1.2) brightness(0.75)",
                  opacity: index === 0 ? 1 : index === 1 ? 0.55 : 0.35,
                  mixBlendMode: index === 0 ? "normal" : index === 1 ? "screen" : "overlay",
                }}
              />
            ))}

            <div
              className="pointer-events-none absolute h-[200%] w-[200%] -left-1/2 -top-1/2 opacity-40"
              style={{
                backgroundImage:
                  "repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 40px, rgba(253,250,240,0.06) 41px, transparent 42px)",
                transform: "translateZ(120px)",
              }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute bottom-8 left-1/2 z-20 h-14 w-px -translate-x-1/2 bg-gradient-to-b from-cocoam-cream to-transparent halide-scroll-hint"
        aria-hidden="true"
      />
    </section>
  );
}

export default HalideTopoHero;
