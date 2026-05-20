"use client";

import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { label: "Skupiny", href: "#skupiny" },
  { label: "O autoškole", href: "#o-autoskole" },
  { label: "Školící středisko", href: "#skolici" },
  { label: "Ceník", href: "#cenik" },
  { label: "Přihlášky", href: "#prihlasky" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#111110]/90 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
        aria-label="Hlavní navigace"
      >
        {/* Logo */}
        <a href="#" className="flex items-baseline">
          <span className="font-barlow-condensed font-black text-2xl uppercase leading-none tracking-tight" style={{ color: "#F2F0EB" }}>
            <span style={{ color: "#F5C000" }}>A</span>utoškola
          </span>
          <span className="font-barlow-condensed font-black text-2xl uppercase leading-none tracking-tight ml-1.5" style={{ color: "#F5C000" }}>
            Kadlec
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-6" role="list">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium transition-colors duration-150 font-barlow hover:opacity-100"
                style={{ color: "#888880" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#F2F0EB")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#888880")}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA + mobile trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#kontakt"
            className="hidden sm:inline-flex items-center justify-center h-9 px-5 rounded-sm font-semibold text-sm transition-colors duration-150 font-barlow"
            style={{ backgroundColor: "#F5C000", color: "#111110" }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#C99800")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#F5C000")}
          >
            Přihlásit se
          </a>

          {/* Mobile hamburger */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <button
                  className="lg:hidden flex items-center justify-center w-9 h-9 transition-colors"
                  aria-label="Otevřít menu"
                  style={{ color: "#F2F0EB" }}
                />
              }
            >
              <Menu size={22} aria-hidden="true" />
            </SheetTrigger>
            <SheetContent
              side="right"
              showCloseButton={false}
              className="p-0 border-l border-white/5 w-full sm:w-80"
              style={{ backgroundColor: "#111110" }}
            >
              <div className="flex flex-col h-full">
                {/* Sheet header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
                  <a
                    href="#"
                    className="flex items-baseline"
                    onClick={() => setOpen(false)}
                  >
                    <span className="font-barlow-condensed font-black text-xl uppercase" style={{ color: "#F2F0EB" }}>
                      <span style={{ color: "#F5C000" }}>A</span>utoškola
                    </span>
                    <span className="font-barlow-condensed font-black text-xl uppercase ml-1.5" style={{ color: "#F5C000" }}>
                      Kadlec
                    </span>
                  </a>
                </div>

                {/* Mobile nav links */}
                <nav className="flex flex-col px-6 py-8 gap-1 flex-1">
                  {links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="font-barlow-condensed font-bold text-2xl uppercase tracking-wide py-2 transition-colors duration-150"
                      style={{ color: "#888880" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#F5C000")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#888880")}
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>

                <div className="px-6 pb-8">
                  <a
                    href="#kontakt"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center w-full h-12 font-bold text-sm uppercase tracking-widest rounded-sm transition-colors duration-150 font-barlow"
                    style={{ backgroundColor: "#F5C000", color: "#111110" }}
                  >
                    Přihlásit se
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
