"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { primaryNavigation } from "@/data/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { useBooking } from "@/context/BookingContext";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const mobileOpen = mobileOpenPath === pathname;
  const setMobileOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    setMobileOpenPath((prevPath) => {
      const prevOpen = prevPath === pathname;
      const nextOpen = typeof open === "function" ? open(prevOpen) : open;
      return nextOpen ? pathname : null;
    });
  };
  const { state } = useBooking();

  const selectedRoomCount = Object.values(state.selectedRooms).reduce(
    (sum, q) => sum + q,
    0
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          isTransparent
            ? "bg-transparent py-5 border-b border-white/10"
            : "bg-ivory/95 backdrop-blur-md py-3.5 border-b border-forest/10 shadow-[0_4px_24px_rgba(24,61,50,0.06)]"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <BrandLogo
            variant={isTransparent ? "light" : "dark"}
            showDescriptor={false}
          />

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {primaryNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-[13px] font-medium tracking-[0.08em] uppercase transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full ${
                  isTransparent
                    ? "text-ivory/90 hover:text-white"
                    : "text-charcoal/85 hover:text-forest"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/booking"
              className={`group inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                isTransparent
                  ? "bg-ivory text-forest hover:bg-gold hover:text-forest"
                  : "bg-forest text-ivory hover:bg-botanical"
              }`}
            >
              <span>
                Book Your Stay
                {selectedRoomCount > 0 ? ` (${selectedRoomCount})` : ""}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className={`inline-flex lg:hidden h-10 w-10 items-center justify-center border transition-colors ${
              isTransparent
                ? "border-ivory/30 text-ivory hover:bg-white/10"
                : "border-forest/20 text-forest hover:bg-forest/5"
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-forest px-6 pb-10 pt-24 text-ivory lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {primaryNavigation.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between border-b border-ivory/10 py-4 font-serif text-2xl tracking-wide text-ivory transition-colors hover:text-gold"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs tracking-widest text-gold/70">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="mt-8 space-y-5 border-t border-ivory/15 pt-6">
              <p className="text-xs uppercase tracking-[0.22em] text-sage">
                Munnar · Kerala · India
              </p>
              <Link
                href="/booking"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 bg-gold px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-ivory"
              >
                <span>
                  Book Your Stay
                  {selectedRoomCount > 0 ? ` (${selectedRoomCount})` : ""}
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
