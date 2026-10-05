"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { useLabels } from "@/components/providers/LabelsProvider";

type SiteLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
};

/**
 * Link for CMS-provided URLs. Internal paths use client-side nav.
 * External URLs open in a new tab and announce it to screen readers.
 */
export function SiteLink({ href, children, ...props }: SiteLinkProps) {
  const labels = useLabels();

  if (href.startsWith("/")) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }

  const opensNewTab = href.startsWith("http");

  return (
    <a
      href={href}
      {...(opensNewTab && {
        target: "_blank",
        rel: "noopener noreferrer",
      })}
      {...props}
    >
      {children}
      {opensNewTab && labels?.opensInNewTab && (
        <span className="sr-only"> {labels.opensInNewTab} </span>
      )}
    </a>
  );
}
