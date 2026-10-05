import Image from "next/image";
import { SITE_SETTINGS_QUERY_RESULT } from "@/sanity.types";
import { SiteLink } from "@/components/ui/SiteLink";

type Settings = NonNullable<SITE_SETTINGS_QUERY_RESULT>;

type FooterProps = {
  columns: Settings["footerColumns"];
  wordmark: Settings["footerWordmark"];
};

/**
 * Site footer: link columns over a large, dimmed wordmark.
 */
export function Footer({
  columns,
  wordmark
}: FooterProps) {
  return (
    <footer className="overflow-hidden bg-basement-black pt-5.5 pb-11.5 md:pt-8.75 md:pb-14.75">
      {columns && columns.length > 0 && (
        <div className="mx-auto flex w-full max-w-359 flex-wrap gap-x-6.5 gap-y-8 px-5.5 md:gap-x-8 md:px-8">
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
                <ul className="mt-3.5 flex flex-col gap-1 md:mt-4 md:gap-2">
                  {column.links.map((link) => (
                    <li key={link._key}>
                      <SiteLink
                        href={link.href}
                        className="block text-xs/[1.3] font-semibold text-fg transition-colors duration-200 hover:text-accent md:text-body"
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

      {wordmark?.url && wordmark.width && wordmark.height && (
        <div className="mx-auto mt-15.5 w-full max-w-359 md:mt-15.5 md:px-8">
          <Image
            src={wordmark.url}
            width={wordmark.width}
            height={wordmark.height}
            alt=""
            unoptimized
            className="h-auto w-[111%] max-w-none mask-wordmark opacity-[0.165] blur-[2px] md:-ml-0.5 md:blur-xs md:w-[calc(100%+6px)]"
          />
        </div>
      )}
    </footer>
  );
}
