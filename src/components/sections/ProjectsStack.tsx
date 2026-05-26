import { useEffect, useState } from "react";
import { PROJECT_STACK, PROJECT_STACK_SECTION } from "../../data/content";
import { CardStack } from "../ui/card-stack";
import { ScrollReveal } from "../ui/ScrollReveal";

function useCardDimensions() {
  const [dims, setDims] = useState({ width: 520, height: 320 });

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setDims({ width: Math.min(w - 40, 320), height: 220 });
      } else if (w < 1024) {
        setDims({ width: 440, height: 280 });
      } else {
        setDims({ width: 520, height: 320 });
      }
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return dims;
}

export function ProjectsStack() {
  const { width, height } = useCardDimensions();

  return (
    <section id="projets" className="section-padding overflow-hidden bg-cocoam-beige/25">
      <div className="container-wide mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-cocoam-red">
              {PROJECT_STACK_SECTION.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-cocoam-dark md:text-4xl lg:text-5xl">
              {PROJECT_STACK_SECTION.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-cocoam-dark/65 md:text-lg">
              {PROJECT_STACK_SECTION.description}
            </p>
            <p className="mt-3 text-xs text-cocoam-dark/45">
              Glissez, cliquez ou utilisez les flèches du clavier
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="mt-12 md:mt-16">
            <CardStack
              items={PROJECT_STACK}
              initialIndex={0}
              autoAdvance
              intervalMs={3200}
              pauseOnHover
              showDots
              cardWidth={width}
              cardHeight={height}
              spreadDeg={width < 400 ? 36 : 48}
              maxVisible={width < 640 ? 5 : 7}
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
