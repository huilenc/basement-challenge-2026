"use client";

import { useEffect, useId, useRef, useState } from "react";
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
        className="-mr-4 flex h-10 items-center px-4"
      >
        <svg aria-hidden overflow="visible" width="40" height="10.5" viewBox="0 0 40 10.5" fill="none" stroke="currentColor" className="text-basement-white">
          <path d="M0 .5h40M0 5.25h40M0 10h40" />
        </svg>
      </button>

      {open && (
        <div
          id={panelId}
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) setOpen(false);
          }}
          className="absolute inset-x-0 top-full mt-2 rounded-[10px] bg-basement-black bg-bar p-2 shadow-bar"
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
              className={buttonStyles("main-dark-flat", "mt-2 w-full")}
            >
              {cta.label}
            </SiteLink>
          )}
        </div>
      )}
    </div>
  );
}
