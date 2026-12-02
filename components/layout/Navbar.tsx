"use client";

import { useEffect, useRef, useState } from "react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import Container from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { navLinks, siteData } from "@/lib/data";

const PANEL_ID = "mobile-nav";
const linkClass =
  "inline-flex h-11 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/70 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#top"
          aria-label={`${siteData.name}, back to top`}
          className="inline-flex h-11 items-center rounded-md font-heading text-xl font-bold tracking-tight text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          PC
          <span aria-hidden className="ml-0.5 mt-2 size-1.5 rounded-full bg-highlight" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </a>
          ))}
          <Button asChild variant="outline" size="lg" className="ml-2">
            <a href={siteData.resume} target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </Button>
        </nav>

        <Button
          ref={buttonRef}
          variant="ghost"
          size="icon-lg"
          className="size-11 md:hidden"
          aria-expanded={open}
          aria-controls={PANEL_ID}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </Button>
      </Container>

      <AnimatePresence>
        {open && (
          <m.nav
            id={PANEL_ID}
            aria-label="Mobile"
            className="absolute inset-x-0 top-full border-b border-border bg-background/95 backdrop-blur-md md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <Container className="flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className={linkClass} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              ))}
              <Button asChild variant="outline" size="lg" className="mt-2 w-fit">
                <a href={siteData.resume} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                  Resume
                </a>
              </Button>
            </Container>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
