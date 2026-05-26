import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type SectionTone = "cream" | "beige" | "red";

type SectionProps = {
  id?: string;
  tone?: SectionTone;
  as?: ElementType;
  className?: string;
  innerClassName?: string;
  contained?: boolean;
  children: ReactNode;
};

const toneClasses: Record<SectionTone, string> = {
  cream: "section-cream bg-cocoam-cream",
  beige: "section-beige bg-cocoam-beige/30",
  red: "section-red bg-cocoam-red text-cocoam-cream",
};

export function Section({
  id,
  tone = "cream",
  as: Tag = "section",
  className,
  innerClassName,
  contained = true,
  children,
}: SectionProps) {
  return (
    <Tag id={id} className={cn("section", toneClasses[tone], className)}>
      {contained ? (
        <div className={cn("section-inner container-wide mx-auto max-w-6xl", innerClassName)}>
          {children}
        </div>
      ) : (
        children
      )}
    </Tag>
  );
}

export default Section;
