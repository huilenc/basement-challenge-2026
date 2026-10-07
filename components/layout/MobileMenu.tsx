"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { SITE_SETTINGS_QUERY_RESULT } from "@/sanity.types";
import { NavLink } from "@/components/layout/NavLink";
import { useLabels } from "@/components/providers/LabelsProvider";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { SiteLink } from "@/components/ui/SiteLink";

type Settings = NonNullable<SITE_SETTINGS_QUERY_RESULT>;

type MobileMenuProps = {
  navigation: Settings["navigation"];
  cta: Settings["navCta"];
};

const ICON = {
  top: {
    closed: "M0 0.5L40 0.5",
    open: "M12 -2.75L28 13.25"
  },
  middle: {
    closed: "M0 5.25L40 5.25",
    open: "M20 5.25L20 5.25",
  },
  bottom: {
    closed: "M0 10L40 10",
    open: "M12 13.25L28 -2.75"
  },
};
const ICON_TRANSITION = {
  duration: 0.25,
  ease: [0.22, 1, 0.36, 1]
} as const;

/**
 * Menu toggle and dropdown for viewports where the inline nav is hidden.
 * Closes on Escape, on a click outside, and when a link is followed.
 */
export function MobileMenu({
  navigation,
  cta
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const labels = useLabels();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? labels?.closeMenu : labels?.openMenu}
        onClick={() => setOpen((value) => !value)}
        className="-mr-4 flex h-10 cursor-pointer items-center px-4"
      >
        <svg aria-hidden overflow="visible" width="40" height="10.5" viewBox="0 0 40 10.5" fill="none" stroke="currentColor" className="text-basement-white">
          <m.path
            d={ICON.top.closed}
            initial={false}
            animate={{
              d: open ? ICON.top.open : ICON.top.closed
            }}
            transition={ICON_TRANSITION}
          />
          <m.path
            d={ICON.middle.closed}
            initial={false}
            animate={{
              d: open ? ICON.middle.open : ICON.middle.closed,
              opacity: open ? 0 : 1
            }}
            transition={ICON_TRANSITION}
          />
          <m.path
            d={ICON.bottom.closed}
            initial={false}
            animate={{
              d: open ? ICON.bottom.open : ICON.bottom.closed
            }}
            transition={ICON_TRANSITION}
          />
        </svg>
      </button>

      <AnimatePresence>
      {open && (
        <m.div
            id={panelId}
            initial={{
              opacity: 0,
              y: -8,
              scale: 0.98
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -8,
              scale: 0.98
            }}
            transition={{
              duration: 0.2,
              ease: [0.22, 1, 0.36, 1]
            }}
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) setOpen(false);
          }}
          className="absolute inset-x-0 top-full mt-2 origin-top rounded-[10px] bg-basement-black bg-bar p-2 shadow-bar"
        >
          {navigation && navigation.length > 0 && (
            <nav aria-label={labels?.mainNavigation}>
              <ul className="flex flex-col">
                {navigation.map((item) => (
                  <li key={item._key}>
                    <NavLink href={item.href}>
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {cta && (
            <SiteLink
              href={cta.href}
              className={buttonStyles("main-dark", "mt-2 w-full")}
            >
              {cta.label}
            </SiteLink>
          )}
        </m.div>
      )}
      </AnimatePresence>
    </div>
  );
}
