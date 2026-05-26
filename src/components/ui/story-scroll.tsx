import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

function cx(...parts: Array<string | undefined | false | null>): string {
  return parts.filter(Boolean).join(" ");
}

export interface FlowSectionProps {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  id?: string;
  "aria-label"?: string;
}

export const FlowSection: React.FC<FlowSectionProps> = ({
  className,
  style = {},
  children,
  id,
  "aria-label": ariaLabel,
}) => (
  <section
    id={id}
    data-flow-section
    aria-label={ariaLabel}
    className={cx(
      "relative w-full overflow-hidden py-16 md:py-20 lg:min-h-screen lg:py-0",
      className,
    )}
  >
    <div
      data-flow-inner
      className={cx(
        "flow-art-container relative flex w-full flex-col justify-between gap-6 px-[clamp(1.25rem,4vw,4rem)] pb-[clamp(2rem,4vw,4rem)]",
        "lg:min-h-screen lg:pt-[clamp(5rem,10vw,7rem)]",
        "pt-24 will-change-transform",
      )}
      style={{ transformOrigin: "bottom left", ...style }}
    >
      {children}
    </div>
  </section>
);

export interface FlowArtProps {
  children: React.ReactNode;
  className?: string;
  "aria-label"?: string;
}

const childCount = (children: React.ReactNode) => React.Children.count(children);

export const FlowArt: React.FC<FlowArtProps> = ({
  children,
  className,
  "aria-label": ariaLabel = "Sections narrative",
}) => {
  const containerRef = useRef<HTMLElement>(null);
  const [scrollEnabled, setScrollEnabled] = useState(false);

  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopMq = window.matchMedia("(min-width: 1024px)");

    const update = () => {
      setScrollEnabled(desktopMq.matches && !motionMq.matches);
    };

    update();
    motionMq.addEventListener("change", update);
    desktopMq.addEventListener("change", update);
    return () => {
      motionMq.removeEventListener("change", update);
      desktopMq.removeEventListener("change", update);
    };
  }, []);

  useGSAP(
    () => {
      if (!scrollEnabled || !containerRef.current) return;

      const sections = Array.from(
        containerRef.current.querySelectorAll<HTMLElement>("[data-flow-section]"),
      );
      if (sections.length === 0) return;

      const triggers: ScrollTrigger[] = [];

      sections.forEach((section, i) => {
        gsap.set(section, { zIndex: i + 1 });

        const inner = section.querySelector<HTMLElement>(".flow-art-container");
        if (!inner) return;

        if (i > 0) {
          gsap.set(inner, { rotation: 12, transformOrigin: "bottom left" });
          const tween = gsap.to(inner, {
            rotation: 0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "top 28%",
              scrub: true,
            },
          });
          if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
        }

        if (i < sections.length - 1) {
          triggers.push(
            ScrollTrigger.create({
              trigger: section,
              start: "bottom bottom",
              end: "bottom top",
              pin: true,
              pinSpacing: false,
            }),
          );
        }
      });

      ScrollTrigger.refresh();

      return () => {
        triggers.forEach((t) => t.kill());
      };
    },
    { scope: containerRef, dependencies: [childCount(children), scrollEnabled] },
  );

  if (!scrollEnabled) {
    return (
      <div aria-label={ariaLabel} className={cx("w-full", className)}>
        {children}
      </div>
    );
  }

  return (
    <main
      ref={containerRef}
      aria-label={ariaLabel}
      className={cx("w-full overflow-x-hidden", className)}
    >
      {children}
    </main>
  );
};

export function FlowEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-bold uppercase tracking-[0.28em] opacity-80">{children}</p>
  );
}

export function FlowDivider({ className }: { className?: string }) {
  return (
    <hr
      className={cx("my-[clamp(1rem,2.5vw,2rem)] border-none border-t opacity-30", className)}
    />
  );
}

export function FlowTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[clamp(2.25rem,7vw,6.5rem)] font-bold leading-[0.92] tracking-tight">
      {children}
    </h2>
  );
}

export default FlowArt;
