import Image from "next/image";
import { clsx } from "clsx";
import { SITE_SETTINGS_QUERY_RESULT } from "@/sanity.types";
import { SiteLink } from "@/components/ui/SiteLink";
import { Reveal } from "../ui/Reveal";

type Settings = NonNullable<SITE_SETTINGS_QUERY_RESULT>;

// The footer's content is 1378.44px wide in the design, a touch wider than the page container.
const FOOTER_CONTAINER = "mx-auto w-full md:max-w-[1430.44px] md:px-6.5";

type FooterProps = {
  columns: Settings["footerColumns"];
  wordmark: Settings["footerWordmark"];
  copyright: Settings["copyright"];
  note: Settings["footerNote"];
  badge: Settings["footerBadge"];
};

/**
 * Site footer: link columns over a large, dimmed wordmark.
 */
export function Footer({
  columns,
  wordmark,
  copyright,
  note,
  badge
}: FooterProps) {
  return (
    <footer className="overflow-hidden border-t border-basement-grey bg-basement-black pt-4.75 pb-2.5 md:pt-8.5 md:pb-3.75">
      {columns && columns.length > 0 && (
        <div className={clsx(FOOTER_CONTAINER, "flex flex-wrap gap-x-6.5 gap-y-8 px-5.5 md:gap-x-8.5")}>
          {columns.map((column) => (
            <nav
              key={column._key}
              aria-labelledby={`footer-${column._key}`}
              className="first:min-w-18 md:w-50 md:first:min-w-0"
            >
              <h2
                id={`footer-${column._key}`}
                className="font-mono text-xs/[1.4] font-medium tracking-[-0.01em] text-accent uppercase md:text-label"
              >
                {column.title}
              </h2>

              {column.links && column.links.length > 0 && (
                <ul className="mt-2.5 flex flex-col md:mt-4 md:gap-2">
                  {column.links.map((link) => (
                    <li key={link._key}>
                      <SiteLink
                        href={link.href}
                        className="flex min-h-6 items-center text-xs/[1.3] font-semibold text-fg transition-colors duration-200 hover:text-accent md:block md:min-h-0 md:text-body"
                      >
                        {link.label}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              )}
            </nav>
          ))}
        </div>
      )}

      {/* A page can ask for a plain wordmark with `data-plain-footer`, when it
          already has static of its own. The `!` beats the reveal's inline styles. */}
      {wordmark?.url && wordmark.width && wordmark.height && (
        <Reveal className={clsx(FOOTER_CONTAINER, "mt-17 in-[body:has([data-plain-footer])]:transform-none! in-[body:has([data-plain-footer])]:filter-none! md:mt-16.25")}>
          <Image
            src={wordmark.url}
            width={wordmark.width}
            height={wordmark.height}
            alt=""
            unoptimized
            className="h-auto w-full mask-wordmark opacity-[0.165] blur-[2px] md:blur-xs"
          />
        </Reveal>
      )}

      {(copyright || note) && (
        <div className={clsx(FOOTER_CONTAINER, "mt-3 flex items-center justify-between gap-4 pr-3.75 pl-3 font-mono text-[9px]/[1.2] font-medium tracking-[-0.01em] text-subtle uppercase md:mt-4.25 md:min-h-6 md:items-end md:text-label")}>
          {copyright && <p className="max-w-38 md:max-w-none">{copyright}</p>}

          {note && (
            <p className="ml-auto flex items-center gap-2 md:gap-4">
              {note}
              {badge?.url && badge.width && badge.height && (
                <Image
                  src={badge.url}
                  width={badge.width}
                  height={badge.height}
                  alt={badge.alt ?? ""}
                  unoptimized
                  className="h-3 w-auto md:h-6"
                />
              )}
            </p>
          )}
        </div>
      )}
    </footer>
  );
}
