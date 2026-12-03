"use client";

import { useEffect, useRef, useState } from "react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteData } from "@/lib/data";
import NavLinks from "./NavLinks";

const PANEL_ID = "mobile-nav";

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
    <>
      {/* The blend sits on the bar only: the opaque mobile panel must not be inverted */}
      <header className="fixed inset-x-0 top-0 z-50 flex h-[72px] items-center justify-between px-(--gutter) text-foreground mix-blend-difference">
        <a
          href="#top"
          data-cursor="link"
          aria-label={`${siteData.name}, back to top`}
          className="inline-flex h-11 items-center rounded-md font-heading text-lg font-bold focus-ring"
        >
          {siteData.initials}
          <span aria-hidden className="mt-2 ml-0.5 size-1.5 rounded-full bg-highlight" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          <NavLinks />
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
      </header>

      <AnimatePresence>
        {open && (
          <m.nav
            id={PANEL_ID}
            aria-label="Mobile"
            className="fixed inset-x-0 top-0 z-40 flex flex-col border-b border-border bg-background px-(--gutter) pt-[72px] pb-6 md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <NavLinks className="text-title" onNavigate={() => setOpen(false)} />
          </m.nav>
        )}
      </AnimatePresence>
    </>
  );
}
