import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SiteLink } from "@/components/ui/SiteLink";
import { Text } from "@/components/ui/Text";

/**
 * Shown for a post that does not exist and for any unknown address.
 * Its copy comes from the Site settings document. Behind it, a huge "404"
 * tunes in through television static, like a channel with no signal.
 */
export default async function NotFound() {
  const settings = await getSiteSettings();
  const content = settings?.notFound;

  return (
    <section data-animate-at-once data-plain-footer className="relative isolate flex min-h-[70svh] items-center overflow-hidden py-24 md:py-40">
      {/* Decoration: the code is also in the label below, as real text. */}
      {content?.code && (
        <Reveal className="pointer-events-none absolute right-0 bottom-0 -z-10 select-none md:right-8">
          <span
            aria-hidden
            className="block mask-wordmark text-[clamp(11rem,36vw,34rem)] leading-[0.8] font-semibold tracking-[-0.06em] text-fg opacity-[0.14]"
          >
            {content.code}
          </span>
        </Reveal>
      )}

      <Container>
        {content?.code && (
          <Text variant="label" className="block text-accent">
            {content.code}
          </Text>
        )}

        {content?.heading && (
          <Text variant="display" className="mt-4 max-w-89.5 md:mt-6 md:max-w-200">
            {content.heading}
          </Text>
        )}

        {content?.text && (
          <Text variant="lead" className="mt-6 max-w-140 text-muted md:mt-8">
            {content.text}
          </Text>
        )}

        {content?.cta && (
          <SiteLink href={content.cta.href} className={buttonStyles("main-light", "mt-10 md:mt-12")}>
            {content.cta.label}
          </SiteLink>
        )}
      </Container>
    </section>
  );
}
