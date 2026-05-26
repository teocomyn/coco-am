import { Suspense, lazy } from "react";
import { Hero } from "../components/sections/Hero";
import { usePageMeta } from "@/hooks/usePageMeta";

const TrackRecordSection = lazy(() =>
  import("../components/sections/TrackRecordSection").then((m) => ({ default: m.TrackRecordSection })),
);
const Portfolio = lazy(() =>
  import("../components/sections/Portfolio").then((m) => ({ default: m.Portfolio })),
);
const Method = lazy(() => import("../components/sections/Method").then((m) => ({ default: m.Method })));
const Team = lazy(() => import("../components/sections/Team").then((m) => ({ default: m.Team })));
const StoryFinale = lazy(() =>
  import("../components/sections/StoryFinale").then((m) => ({ default: m.StoryFinale })),
);

function BelowFoldFallback() {
  return <div className="min-h-[30vh]" aria-hidden="true" />;
}

export function Home() {
  usePageMeta();

  return (
    <>
      <Hero />
      <Suspense fallback={<BelowFoldFallback />}>
        <TrackRecordSection />
        <Portfolio />
        <Method />
        <Team />
        <StoryFinale />
      </Suspense>
    </>
  );
}
