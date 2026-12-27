"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Contours } from "@/components/ui/Contours";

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
            <Contours variant="b" />
            <div className="relative z-10 flex min-h-full flex-col px-6 pb-10 pt-28 sm:px-10">
              <nav aria-label="Mobile">
                <ul className="border-t border-paper/15">
                  {primaryLinks.map((item) => {
                    const active = isActivePath(pathname, item.href);
                    return (
                      <li key={item.href} className="border-b border-paper/15">
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setOpen(false)}
                          className="mobile-overlay-link"
                        >
                          {item.label}
                          <ArrowUpRight aria-hidden="true" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="mt-7 flex items-center justify-between gap-4 rounded-full bg-yellow px-6 py-4 text-ink transition-colors hover:bg-paper"
                >
                  <span className="cond text-[26px]">Contact</span>
                  <span className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em]">
                    Let&apos;s talk
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </Link>
              </nav>

              <div className="mt-auto pt-12">
                <p className="hud-label">Open to work</p>
                <p className="mt-2 max-w-xs text-sm leading-6 text-fog">
                  {profile.availability}
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  onClick={() => setOpen(false)}
                  className="mt-3 inline-block text-sm text-paper underline decoration-paper/30 underline-offset-4 transition-colors hover:decoration-yellow"
                >
                  {profile.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
