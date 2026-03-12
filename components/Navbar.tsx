"use client";

import { useState, useEffect } from "react";
import { Building2, Menu, X } from "lucide-react";
import { Button } from "./ui/button";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
] as const;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const overHero = !isScrolled;

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <nav
          className={`pointer-events-auto mx-4 mt-4 rounded-xl transition-all duration-300 md:mx-6 md:mt-6 lg:mx-8 lg:mt-8 ${
            overHero
              ? "bg-black/40 py-3 shadow-lg backdrop-blur-md md:py-4"
              : "bg-background/95 py-3 shadow-md backdrop-blur-md md:py-4"
          }`}
          aria-label="Main navigation"
        >
          <div className="container mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex items-center justify-between">
              <a
                href="#"
                className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-2 rounded-lg outline-none ring-ring focus-visible:ring-2"
                aria-label="BuildCraft home"
              >
                <Building2
                  className={`h-8 w-8 shrink-0 ${overHero ? "text-white" : "text-primary"}`}
                  aria-hidden
                />
                <span
                  className={`font-heading text-xl font-bold ${overHero ? "text-white" : "text-foreground"}`}
                >
                  BuildCraft
                </span>
              </a>

              <div className="hidden items-center gap-1 md:flex md:gap-2">
                {NAV_LINKS.map(({ href, label }) => (
                  <a
                    key={href}
                    href={href}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      overHero
                        ? "text-white/90 hover:text-white"
                        : "text-foreground/80 hover:text-foreground"
                    }`}
                  >
                    {label}
                  </a>
                ))}
                <Button asChild size="sm" className="ml-2">
                  <a
                    href="#contact"
                    className="cursor-pointer font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Contact Us
                  </a>
                </Button>
              </div>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className={`flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  overHero ? "text-white" : "text-foreground"
                }`}
                aria-label="Open menu"
                aria-expanded={isMobileMenuOpen}
              >
                <Menu className="h-6 w-6" aria-hidden />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-200 md:hidden ${
          isMobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isMobileMenuOpen}
        onClick={closeMobileMenu}
      />
      <div
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-sm flex-col bg-background shadow-xl transition-transform duration-300 ease-out md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile menu"
      >
        <div className="flex items-center justify-between border-b px-4 py-4">
          <span className="font-heading text-lg font-bold">Menu</span>
          <button
            type="button"
            onClick={closeMobileMenu}
            className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Close menu"
          >
            <X className="h-6 w-6" aria-hidden />
          </button>
        </div>
        <nav className="flex flex-col gap-1 p-4" aria-label="Mobile navigation">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={closeMobileMenu}
              className="cursor-pointer rounded-lg px-4 py-3 text-base font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {label}
            </a>
          ))}
          <Button asChild className="mt-4 w-full">
            <a href="#contact" onClick={closeMobileMenu}>
              Contact Us
            </a>
          </Button>
        </nav>
      </div>
    </>
  );
}
