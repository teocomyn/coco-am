import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CookieBanner } from "./components/layout/CookieBanner";
import { FloatingCTA } from "./components/layout/FloatingCTA";
import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { Contact } from "./pages/Contact";
import { Home } from "./pages/Home";
import { HotelSportifStJorioz } from "./pages/HotelSportifStJorioz";
import { LeRupella } from "./pages/LeRupella";
import { MentionsLegales } from "./pages/MentionsLegales";
import { PolitiqueConfidentialite } from "./pages/PolitiqueConfidentialite";

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0">
        {children}
      </div>
      <Footer />
      <CookieBanner />
      <FloatingCTA />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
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
          path="/contact"
          element={
            <AppLayout>
              <Contact />
            </AppLayout>
          }
        />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route
          path="/politique-confidentialite"
          element={<PolitiqueConfidentialite />}
        />
      </Routes>
    </BrowserRouter>
  );
}
