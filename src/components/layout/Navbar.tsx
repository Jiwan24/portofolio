"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const primaryLinks = siteConfig.nav.filter((item) => item.href !== "/contact");

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 120 && y > lastY + 4 && !open);
      if (y < lastY - 4 || y <= 120) setHidden(false);
      lastY = y;
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "site-nav",
          scrolled && "is-scrolled",
          hidden && !open && "is-hidden",
          open && "is-open",
        )}
      >
        <Link
          href="/"
          aria-label="Rahmat Hidayat — home"
          className="nav-brand"
          onClick={() => setOpen(false)}
        >
          Rahmat Hidayat
        </Link>

        <nav aria-label="Primary" className="nav-primary">
          <ul className="nav-links">
            {primaryLinks.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-end">
          <Link
            href="/contact"
            className="nav-cta"
            onClick={() => setOpen(false)}
          >
            Contact
            <ArrowUpRight aria-hidden="true" />
          </Link>

          <button
            type="button"
            className="nav-menu-btn"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X aria-hidden="true" />
            ) : (
              <Menu aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            data-lenis-prevent
            className="tone-ink fixed inset-0 z-[60] overflow-y-auto bg-ink text-paper lg:hidden"
          >
            <div className="flex min-h-full flex-col px-6 pb-[calc(32px+env(safe-area-inset-bottom))] pt-24">
              <nav aria-label="Mobile">
                <ul className="grid gap-1.5">
                  {primaryLinks.map((item) => {
                    const active = isActivePath(pathname, item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setOpen(false)}
                          className="mobile-overlay-link"
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="mt-[18px] flex items-center justify-between gap-4 rounded-full bg-yellow px-[22px] py-4 text-ink transition-colors hover:bg-paper"
                >
                  <span className="cond text-[clamp(20px,6vw,26px)]">Contact</span>
                  <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
                </Link>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
