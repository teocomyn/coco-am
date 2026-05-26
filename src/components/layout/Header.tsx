import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { NAV_LINKS, CTA_LABEL } from "../../data/content";
import { Button } from "../ui/Button";
import { Logo } from "../ui/Logo";

function resolveNavHref(href: string, pathname: string) {
  if (href.startsWith("#") && pathname !== "/") {
    return `/${href}`;
  }
  return href;
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!menuOpen) return;

    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
      window.scrollTo(0, scrollY);
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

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
      <header className="site-header">
        <div className="site-header__inner container-wide mx-auto max-w-7xl">
          <Link to="/" aria-label="COCOAM, accueil" className="shrink-0" onClick={closeMenu}>
            <Logo variant="red" size="navMobile" className="lg:hidden" />
            <Logo variant="red" size="nav" className="hidden lg:block" />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigation principale">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={resolveNavHref(link.href, pathname)}
                className="text-sm font-medium text-cocoam-dark/80 transition-colors hover:text-cocoam-red"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button variant="primary" size="sm" onClick={scrollToContact}>
              {CTA_LABEL}
            </Button>
          </div>

          <button
            type="button"
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-cocoam-beige bg-cocoam-cream hover:border-cocoam-red/25 hover:bg-cocoam-beige/30 lg:hidden"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 block h-0.5 w-5 rounded-full bg-cocoam-red transition-transform duration-200 ${
                  menuOpen ? "top-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[6px] block h-0.5 w-5 rounded-full bg-cocoam-red transition-opacity duration-200 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-3 block h-0.5 w-5 rounded-full bg-cocoam-red transition-transform duration-200 ${
                  menuOpen ? "top-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 lg:hidden ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          aria-label="Fermer le menu"
          className={`absolute inset-0 bg-cocoam-dark/25 transition-opacity duration-200 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeMenu}
        />

        <div
          id="mobile-navigation"
          className={`site-header__drawer absolute inset-x-0 bottom-0 flex flex-col overflow-hidden rounded-t-md border border-b-0 border-cocoam-beige bg-cocoam-cream shadow-2xl shadow-cocoam-dark/10 transition-transform duration-200 ease-out ${
            menuOpen ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Navigation mobile">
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
              {CTA_LABEL}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
