import { Hero } from "../components/sections/Hero";
import { Method } from "../components/sections/Method";
import { Portfolio } from "../components/sections/Portfolio";
import { ProjectsStack } from "../components/sections/ProjectsStack";
import { StoryFinale } from "../components/sections/StoryFinale";
import { Team } from "../components/sections/Team";

export function Home() {
  return (
    <>
      <Hero />
      <Method />
      <Team />
      <Portfolio />
      <ProjectsStack />
      <StoryFinale />
    </>
  );
}
