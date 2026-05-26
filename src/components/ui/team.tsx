import { useState } from "react";
import type { TeamMember } from "@/data/content";

export interface TeamGroup {
  title: string;
  members: readonly TeamMember[];
  variant: "lead" | "member";
}

export interface TeamSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  groups: readonly TeamGroup[];
}

function TeamMemberCard({
  member,
  index,
  variant,
}: {
  member: TeamMember;
  index: number;
  variant: "lead" | "member";
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const indexLabel = String(index + 1).padStart(2, "0");

  const imageHeight = variant === "lead" ? "h-[22rem] md:h-[26rem]" : "h-80 md:h-[22rem]";
  const hoverHeight =
    variant === "lead"
      ? "group-hover:h-[21rem] md:group-hover:h-[25rem]"
      : "group-hover:h-[19rem] md:group-hover:h-[21rem]";

  const card = (
    <article className="group overflow-hidden">
      <div
        className={`relative overflow-hidden rounded-sm border border-cocoam-beige/70 bg-cocoam-cream shadow-sm shadow-cocoam-dark/5 transition-all duration-500 group-hover:rounded-md group-hover:border-cocoam-beige group-hover:shadow-md ${imageHeight} ${hoverHeight}`}
      >
        {!loaded && !failed && (
          <div
            className={`absolute inset-0 animate-pulse ${
              member.fallbackTone === "warm"
                ? "bg-gradient-to-br from-cocoam-beige to-cocoam-beige/60"
                : "bg-gradient-to-br from-cocoam-beige/80 to-cocoam-cream"
            }`}
          />
        )}
        <img
          src={member.photo}
          alt={member.name}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover object-top transition-all duration-700 sm:grayscale sm:group-hover:grayscale-0 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          style={{ objectPosition: member.photoPosition ?? "center top" }}
        />
      </div>

      <div className="px-1 pt-4 sm:px-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-bold text-cocoam-dark transition-all duration-500 group-hover:text-cocoam-red md:text-lg">
            {member.name}
          </h3>
          <span className="shrink-0 text-xs font-medium tracking-widest text-cocoam-dark/30">
            _{indexLabel}
          </span>
        </div>

        <div className="mt-1 flex items-center justify-between gap-3">
          <p className="text-sm leading-relaxed text-cocoam-dark/65 transition duration-300 sm:translate-y-4 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
            {member.role}
          </p>
          {member.linkedin && (
            <span className="hidden shrink-0 translate-y-6 text-xs font-semibold uppercase tracking-wider text-cocoam-red opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:inline-block">
              LinkedIn →
            </span>
          )}
        </div>
      </div>
    </article>
  );

  if (member.linkedin) {
    return (
      <a
        href={member.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cocoam-red"
      >
        {card}
      </a>
    );
  }

  return card;
}

export function TeamSection({ eyebrow, title, description, groups }: TeamSectionProps) {
  let memberIndex = 0;

  return (
    <section className="section-padding">
      <div className="container-wide mx-auto max-w-5xl border-t border-cocoam-beige px-0">
        <span className="-ml-1 -mt-3.5 block w-max bg-cocoam-cream px-4 text-xs font-bold uppercase tracking-[0.28em] text-cocoam-red md:-ml-2 md:px-6 md:text-sm">
          {eyebrow}
        </span>

        <div className="mt-10 gap-8 sm:grid sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:mt-16 md:gap-12">
          <h2 className="text-3xl font-bold leading-tight text-cocoam-dark md:text-4xl lg:text-[2.75rem]">
            {title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-cocoam-dark/65 sm:mt-0 md:text-lg">
            {description}
          </p>
        </div>

        <div className="mt-14 space-y-14 md:mt-20 md:space-y-16">
          {groups.map((group) => {
            const gridClass =
              group.variant === "lead"
                ? "grid gap-x-6 gap-y-12 sm:grid-cols-2"
                : "grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3";

            return (
              <div key={group.title}>
                <h3 className="mb-6 border-t border-cocoam-beige/80 pt-6 text-sm font-bold uppercase tracking-[0.22em] text-cocoam-dark/50">
                  {group.title}
                </h3>
                <div className={gridClass}>
                  {group.members.map((member) => {
                    const card = (
                      <TeamMemberCard
                        key={member.name}
                        member={member}
                        index={memberIndex}
                        variant={group.variant}
                      />
                    );
                    memberIndex += 1;
                    return card;
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TeamSection;
