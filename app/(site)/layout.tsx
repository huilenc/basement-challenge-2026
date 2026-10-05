import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { getSiteSettings } from "@/lib/sanity/siteSettings";

export default async function SiteLayout({
  children
}: {
  children: ReactNode
  }) {
  const settings = await getSiteSettings();

  return (
    <>
      <SkipLink />
      <Header
        navigation={settings?.navigation ?? null}
        cta={settings?.navCta ?? null}
      />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
    </>
  )
}
