"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { NAV_ITEMS } from "@/config/site";
import { useScrollHeader } from "@/hooks/use-scroll-header";
import { cn } from "@/lib/utils";

// Hoisted static logo JSX using official public/site-logo.webp (rendering-hoist-jsx)
const SUITMEDIA_LOGO = (
  <Image
    src="/site-logo.webp"
    alt="Suitmedia"
    width={100}
    height={40}
    priority
    className="h-9 w-auto object-contain brightness-0 invert"
  />
);

function isActiveRoute(pathname, href) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const { isVisible, isAtTop } = useScrollHeader();
  const [menuOpenPath, setMenuOpenPath] = useState(null);

  const isMobileMenuOpen = menuOpenPath === pathname;

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpenPath(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <motion.header
      initial={false}
      animate={{ y: isVisible || isMobileMenuOpen ? 0 : "-100%" }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-200",
        isAtTop && !isMobileMenuOpen
          ? "bg-[#FF6600]"
          : "bg-[#FF6600]/85 shadow-md backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/ideas"
          aria-label="Suitmedia home"
          className="rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FF6600]"
        >
          {SUITMEDIA_LOGO}
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const active = isActiveRoute(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-block rounded-sm py-2 text-[15px] text-white transition-opacity",
                      "hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FF6600]",
                      active ? "font-semibold opacity-100" : "font-normal opacity-90"
                    )}
                  >
                    {item.label}
                    {active ? (
                      <motion.span
                        layoutId="header-active-underline"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-x-0 -bottom-0.5 h-[3px] rounded-full bg-white"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() =>
            setMenuOpenPath((prev) => (prev === pathname ? null : pathname))
          }
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 md:hidden"
        >
          {isMobileMenuOpen ? (
            <X aria-hidden="true" className="h-6 w-6" />
          ) : (
            <Menu aria-hidden="true" className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence initial={false}>
        {isMobileMenuOpen ? (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/20 bg-[#FF6600]/95 backdrop-blur-md md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3">
              {NAV_ITEMS.map((item) => {
                const active = isActiveRoute(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuOpenPath(null)}
                      className={cn(
                        "flex items-center justify-between rounded-lg px-3 py-3 text-[15px] text-white transition-colors",
                        "hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80",
                        active ? "bg-white/15 font-semibold" : "font-normal opacity-95"
                      )}
                    >
                      <span>{item.label}</span>
                      {active ? (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-white"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
