import {
  TEAM_CORE,
  TEAM_LEADERS,
  TEAM_SECTION,
} from "@/data/content";
import { TeamSection } from "@/components/ui/team";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const TEAM_GROUPS = [
  { title: "Direction", members: TEAM_LEADERS, variant: "lead" as const },
  { title: "Équipe opérationnelle", members: TEAM_CORE, variant: "member" as const },
];

export function Team() {
  return (
    <ScrollReveal>
      <div id="equipe">
        <TeamSection
          eyebrow={TEAM_SECTION.eyebrow}
          title={TEAM_SECTION.title}
          description={TEAM_SECTION.description}
          groups={TEAM_GROUPS}
        />
      </div>
    </ScrollReveal>
  );
}
