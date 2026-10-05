"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SiteLink } from "../ui/SiteLink";

type NavLinkProps = {
  href: string;
  children: ReactNode;
};

export function NavLink({
  href,
  children
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive = href.startsWith("/") && pathname.startsWith(href);

  return (
    <SiteLink
      href={href}
      aria-current={isActive ? "page" : undefined}
      className="block px-4 py-2 text-body font-semibold whitespace-nowrap text-fg transition-colors duration-200 hover:text-accent aria-[current=page]:text-accent"
    >
      {children}
    </SiteLink>
  )
}
