import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { LabelsProvider } from "@/components/providers/LabelsProvider";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { ButtonWarpFilter } from "@/components/ui/ButtonWarpFilter";

export default async function SiteLayout({
  children
}: {
  children: ReactNode
  }) {
  const settings = await getSiteSettings();
  const labels = settings?.labels ?? null;

  return (
    <LabelsProvider labels={labels}>
      <MotionProvider>
      {labels && <SkipLink label={labels.skipToContent} />}
      <Header
        logo={settings?.logo ?? null}
        navigation={settings?.navigation ?? null}
        cta={settings?.navCta ?? null}
        navLabel={labels?.mainNavigation}
      />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer
        columns={settings?.footerColumns ?? null}
        wordmark={settings?.footerWordmark ?? null}
        copyright={settings?.copyright ?? null}
        note={settings?.footerNote ?? null}
        badge={settings?.footerBadge ?? null}
        />
        <ButtonWarpFilter />
      </MotionProvider>
    </LabelsProvider>
  )
}
