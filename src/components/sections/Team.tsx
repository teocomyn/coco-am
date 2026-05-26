import {
  TEAM_CORE,
  TEAM_LEADERS,
  TEAM_SECTION,
} from "@/data/content";
import { TeamSection } from "@/components/ui/team";
import { Section } from "@/components/ui/Section";

const TEAM_GROUPS = [
  { title: "Direction", members: TEAM_LEADERS, variant: "lead" as const },
  { title: "Équipe opérationnelle", members: TEAM_CORE, variant: "member" as const },
];

export function Team() {
  return (
    <Section id="equipe" tone="cream" innerClassName="max-w-5xl">
      <TeamSection
        eyebrow={TEAM_SECTION.eyebrow}
        title={TEAM_SECTION.title}
        description={TEAM_SECTION.description}
        groups={TEAM_GROUPS}
      />
    </Section>
  );
}
