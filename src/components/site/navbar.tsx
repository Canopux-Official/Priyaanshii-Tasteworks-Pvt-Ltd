"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { primaryNav, type NavLink } from "@/lib/site";
import { durations, easings } from "@/lib/animations";
import { SiteLogoLockup } from "@/components/site/site-logo-lockup";

interface NavbarProps {
  links?: NavLink[];
  cta?: NavLink;
  /** When true, the bar starts transparent over a hero and turns solid on scroll. */
  overHero?: boolean;
  /** Hides parent brand in the navbar until the user scrolls (Sukoon page). */
  revealBrandOnScroll?: boolean;
}

const HERO_FG = "#faf7f2";
const HERO_FG_MUTED = "rgba(250, 247, 242, 0.72)";
const HERO_TEXT_SHADOW = "0 1px 12px rgba(26, 23, 20, 0.45)";

export function Navbar({
  links = primaryNav.links,
  cta = primaryNav.cta,
  overHero = true,
  revealBrandOnScroll = false,
}: NavbarProps = {}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useLayoutEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const onLight = scrolled || open || !overHero;
  const showBrand = !revealBrandOnScroll || onLight;
  const headerHeight = scrolled ? "4rem" : "5rem";

  const isActive = (href: string) => {
    if (href.includes("#")) return false;
    const route = href.split("#")[0];
    if (route === "/") return pathname === "/";
    if (route === "") return false;
    return pathname === route || pathname.startsWith(`${route}/`);
  };

  const mobileMenu =
    mounted &&
    createPortal(
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: durations.normal, ease: easings.out }}
              className="fixed inset-0 z-[200] bg-black/70 lg:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: durations.normal, ease: easings.out }}
              className="fixed inset-y-0 right-0 z-[210] flex w-[min(100%,20rem)] flex-col overflow-y-auto overscroll-contain border-l border-border bg-[#fdfcfa] shadow-[-12px_0_40px_rgba(0,0,0,0.18)] lg:hidden"
              style={{
                paddingTop: `max(${headerHeight}, env(safe-area-inset-top))`,
                paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
              }}
            >
              <ul className="flex flex-col gap-1 px-5 py-4">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={cn(
                        "block border-b border-border-subtle py-4 font-display text-h3 transition-colors",
                        isActive(link.href)
                          ? "text-foreground"
                          : "text-text-secondary",
                      )}
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-6">
                  <Link
                    href={cta.href}
                    className="inline-flex h-12 w-full items-center justify-center rounded-[var(--radius-md)] bg-primary px-6 text-button uppercase tracking-[0.04em] text-primary-foreground"
                    onClick={() => setOpen(false)}
                  >
                    {cta.label}
                  </Link>
                </li>
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>,
      document.body,
    );

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 w-full max-w-[100vw] overflow-x-clip transition-[background-color,border-color] duration-300",
          open ? "z-[220]" : "z-50",
          onLight
            ? "border-b border-border-subtle bg-background/95 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
        style={{
          paddingTop: "env(safe-area-inset-top)",
        }}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-md)] focus:bg-primary focus:px-4 focus:py-2 focus:text-button focus:uppercase focus:tracking-[0.04em] focus:text-primary-foreground"
        >
          Skip to content
        </a>

        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-32 transition-opacity duration-300",
            onLight || (revealBrandOnScroll && !showBrand) ? "opacity-0" : "opacity-100",
          )}
          style={{
            background:
              "linear-gradient(to bottom, rgba(26,23,20,0.55) 0%, rgba(26,23,20,0.28) 45%, rgba(26,23,20,0) 100%)",
          }}
        />

        <nav
          aria-label="Primary"
          className={cn(
            "relative mx-auto grid w-full max-w-[var(--container-wide)] grid-cols-[minmax(0,1fr)_auto] items-center gap-3",
            "pl-[max(1rem,var(--container-padding))] pr-[max(1rem,var(--container-padding))]",
            "h-16 max-lg:transition-none lg:flex lg:justify-between lg:gap-4 lg:transition-[height] lg:duration-300",
            scrolled ? "lg:h-16" : "lg:h-20",
          )}
        >
          <Link
            href="/"
            aria-label="Priyaanshii Tasteworks home"
            aria-hidden={!showBrand}
            tabIndex={showBrand ? undefined : -1}
            className={cn(
              "col-start-1 row-start-1 inline-flex min-h-10 min-w-10 shrink transition-opacity duration-300 hover:opacity-85",
              !showBrand && "pointer-events-none opacity-0",
            )}
          >
            <SiteLogoLockup variant="nav" onLight={onLight} priority />
          </Link>

          <ul className="hidden items-center gap-9 lg:order-2 lg:flex">
            {links.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative text-nav transition-colors",
                      onLight
                        ? active
                          ? "text-foreground"
                          : "text-text-secondary hover:text-foreground"
                        : "",
                    )}
                    style={
                      onLight
                        ? undefined
                        : { color: HERO_FG, textShadow: HERO_TEXT_SHADOW }
                    }
                  >
                    {link.label}
                    <span
                      className={cn(
                        "absolute -bottom-1.5 left-0 h-px bg-current transition-all duration-300",
                        active ? "w-full" : "w-0 group-hover:w-full",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="col-start-2 row-start-1 flex shrink-0 items-center justify-self-end gap-2 sm:gap-3 lg:order-3">
            <Link
              href={cta.href}
              className={cn(
                "hidden h-10 items-center justify-center rounded-[var(--radius-md)] px-5 text-button uppercase tracking-[0.04em] transition-all hover:-translate-y-0.5 lg:inline-flex",
                onLight &&
                  "bg-primary text-primary-foreground hover:bg-[var(--color-primary-hover)]",
              )}
              style={
                onLight
                  ? undefined
                  : { color: HERO_FG, border: `1px solid ${HERO_FG_MUTED}` }
              }
            >
              {cta.label}
            </Link>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "relative inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] lg:hidden",
                onLight && "text-foreground",
              )}
              style={
                onLight
                  ? undefined
                  : {
                      color: HERO_FG,
                      filter: "drop-shadow(0 1px 8px rgba(26,23,20,0.45))",
                    }
              }
            >
              {open ? (
                <X className="h-6 w-6" strokeWidth={1.5} />
              ) : (
                <Menu className="h-6 w-6" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </nav>
      </header>
      {mobileMenu}
    </>
  );
}
