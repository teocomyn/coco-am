import { Suspense, lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CookieBanner } from "./components/layout/CookieBanner";
import { FloatingCTA } from "./components/layout/FloatingCTA";
import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { StickyCTA } from "./components/layout/StickyCTA";
import { Home } from "./pages/Home";

const Contact = lazy(() => import("./pages/Contact").then((m) => ({ default: m.Contact })));
const HotelSportifStJorioz = lazy(() =>
  import("./pages/HotelSportifStJorioz").then((m) => ({ default: m.HotelSportifStJorioz })),
);
const LeRupella = lazy(() => import("./pages/LeRupella").then((m) => ({ default: m.LeRupella })));
const PortfolioProjectRoute = lazy(() =>
  import("./pages/PortfolioProjectRoute").then((m) => ({ default: m.PortfolioProjectRoute })),
);
const MentionsLegales = lazy(() =>
  import("./pages/MentionsLegales").then((m) => ({ default: m.MentionsLegales })),
);
const PolitiqueConfidentialite = lazy(() =>
  import("./pages/PolitiqueConfidentialite").then((m) => ({ default: m.PolitiqueConfidentialite })),
);
const Insights = lazy(() => import("./pages/Insights").then((m) => ({ default: m.Insights })));
const InsightArticlePage = lazy(() =>
  import("./pages/InsightArticlePage").then((m) => ({ default: m.InsightArticlePage })),
);
const CityInvestmentPage = lazy(() =>
  import("./pages/CityInvestmentPage").then((m) => ({ default: m.CityInvestmentPage })),
);

function PageLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center bg-cocoam-cream text-sm text-cocoam-dark/50">
      Chargement…
    </div>
  );
}

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0">
        {children}
        <Footer />
      </div>
      <CookieBanner />
      <FloatingCTA />
      <StickyCTA />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route
            path="/"
            element={
              <AppLayout>
                <Home />
              </AppLayout>
            }
          />
          <Route
            path="/projets/le-rupella"
            element={
              <AppLayout>
                <LeRupella />
              </AppLayout>
            }
          />
          <Route
            path="/projets/hotel-sportif-st-jorioz"
            element={
              <AppLayout>
                <HotelSportifStJorioz />
              </AppLayout>
            }
          />
          <Route
            path="/projets/:slug"
            element={
              <AppLayout>
                <PortfolioProjectRoute />
              </AppLayout>
            }
          />
          <Route
            path="/contact"
            element={
              <AppLayout>
                <Contact />
              </AppLayout>
            }
          />
          <Route
            path="/insights"
            element={
              <AppLayout>
                <Insights />
              </AppLayout>
            }
          />
          <Route
            path="/insights/:slug"
            element={
              <AppLayout>
                <InsightArticlePage />
              </AppLayout>
            }
          />
          <Route
            path="/investissement-hotelier/:slug"
            element={
              <AppLayout>
                <CityInvestmentPage />
              </AppLayout>
            }
          />
          <Route
            path="/mentions-legales"
            element={
              <AppLayout>
                <MentionsLegales />
              </AppLayout>
            }
          />
          <Route
            path="/politique-confidentialite"
            element={
              <AppLayout>
                <PolitiqueConfidentialite />
              </AppLayout>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
