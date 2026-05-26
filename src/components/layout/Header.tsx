import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { NAV_LINKS } from "../../data/content";
import { Button } from "../ui/Button";
import { Logo } from "../ui/Logo";

function resolveNavHref(href: string, pathname: string) {
  if (href.startsWith("#") && pathname !== "/") {
    return `/${href}`;
  }
  return href;
}

export function Header() {
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setCompact(window.scrollY > 40);
  }, [pathname]);

  const isProjectPage = pathname.startsWith("/projets/");
  const transparent = isProjectPage && !compact && !menuOpen;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollToContact = () => {
    setMenuOpen(false);
    navigate("/contact");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          transparent
            ? "border-transparent bg-transparent"
            : compact || menuOpen
              ? "border-cocoam-beige/70 bg-cocoam-cream/96 shadow-sm backdrop-blur-md"
              : "border-cocoam-beige/30 bg-cocoam-cream/90 backdrop-blur-md lg:border-transparent lg:bg-cocoam-cream/80"
        }`}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="container-wide flex min-h-[3.75rem] items-center justify-between gap-4 px-5 sm:min-h-[4rem] sm:px-6 md:px-10 lg:min-h-0 lg:px-16 lg:py-5 xl:py-7">
          <Link to="/" aria-label="COCOAM — Accueil" className="shrink-0" onClick={closeMenu}>
            <Logo variant={transparent ? "cream" : "red"} size="navMobile" className="lg:hidden" />
            <Logo
              variant={transparent ? "cream" : "red"}
              size={compact ? "navCompact" : "nav"}
              className="hidden lg:block"
            />
          </Link>

          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Navigation principale"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={resolveNavHref(link.href, pathname)}
                className={`text-sm font-medium transition-colors ${
                  transparent
                    ? "text-cocoam-cream/85 hover:text-cocoam-cream"
                    : "text-cocoam-dark/80 hover:text-cocoam-red"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button variant={transparent ? "cream" : "primary"} onClick={scrollToContact}>
              Échanger avec l'équipe
            </Button>
          </div>

          <button
            type="button"
            className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border transition-colors lg:hidden ${
              transparent
                ? "border-cocoam-cream/35 bg-cocoam-dark/10 hover:border-cocoam-cream/60 hover:bg-cocoam-dark/20"
                : "border-cocoam-beige bg-cocoam-cream/80 hover:border-cocoam-red/25 hover:bg-cocoam-beige/30"
            }`}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 block h-0.5 w-5 rounded-full transition-all duration-300 ${
                  transparent ? "bg-cocoam-cream" : "bg-cocoam-red"
                } ${menuOpen ? "top-[6px] rotate-45" : ""}`}
              />
              <span
                className={`absolute left-0 top-[6px] block h-0.5 w-5 rounded-full transition-all duration-300 ${
                  transparent ? "bg-cocoam-cream" : "bg-cocoam-red"
                } ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 top-3 block h-0.5 w-5 rounded-full transition-all duration-300 ${
                  transparent ? "bg-cocoam-cream" : "bg-cocoam-red"
                } ${menuOpen ? "top-[6px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Menu mobile plein écran */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          aria-label="Fermer le menu"
          className={`absolute inset-0 bg-cocoam-dark/25 backdrop-blur-[2px] transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeMenu}
        />

        <div
          id="mobile-navigation"
          className={`absolute inset-x-0 bottom-0 flex max-h-[calc(100dvh-3.75rem-env(safe-area-inset-top))] flex-col overflow-hidden rounded-t-md border border-b-0 border-cocoam-beige bg-cocoam-cream shadow-2xl shadow-cocoam-dark/10 transition-transform duration-300 ease-out ${
            menuOpen ? "translate-y-0" : "translate-y-full"
          }`}
          style={{ top: "calc(3.75rem + env(safe-area-inset-top))" }}
        >
          <nav
            className="flex-1 overflow-y-auto px-6 py-6"
            aria-label="Navigation mobile"
          >
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.28em] text-cocoam-red">
              Navigation
            </p>
            <ul className="divide-y divide-cocoam-beige/80">
              {NAV_LINKS.map((link, index) => (
                <li key={link.href}>
                  <a
                    href={resolveNavHref(link.href, pathname)}
                    className="flex items-center justify-between py-4 text-lg font-medium text-cocoam-dark transition-colors hover:text-cocoam-red"
                    onClick={closeMenu}
                  >
                    <span>{link.label}</span>
                    <span className="text-xs font-medium tracking-widest text-cocoam-dark/25">
                      _{String(index + 1).padStart(2, "0")}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-cocoam-beige bg-cocoam-beige/20 px-6 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <Button className="w-full shadow-md shadow-cocoam-red/15" onClick={scrollToContact}>
              Échanger avec l'équipe
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
