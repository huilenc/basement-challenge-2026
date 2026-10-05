import Image from "next/image";
import Link from "next/link";
import { SITE_SETTINGS_QUERY_RESULT } from "@/sanity.types";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavLink } from "@/components/layout/NavLink";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { Container } from "@/components/ui/Container";
import { SiteLink } from "@/components/ui/SiteLink";

type Settings = NonNullable<SITE_SETTINGS_QUERY_RESULT>;

type HeaderProps = {
  logo: Settings["logo"];
  navigation: Settings["navigation"];
  cta: Settings["navCta"];
  navLabel?: string;
};

export function Header({
  logo,
  navigation,
  cta,
  navLabel
}: HeaderProps) {
  return (
    <header className="sticky top-3 z-40 mt-3 md:top-5.75 md:mt-5.75">
      <Container>
        <div className="relative flex h-10 items-center justify-between rounded-[10px] bg-bar pr-4 pl-2 shadow-bar backdrop-blur-md md:h-12.5 md:pl-4 lg:pr-[7.5px]">
          {logo?.url && logo.width && logo.height && (
            <Link
              href="/blog"
              className="shrink-0"
            >
              <Image
                src={logo.url}
                width={logo.width}
                height={logo.height}
                alt={logo.alt ?? ""}
                priority
                unoptimized
              />
            </Link>
          )}

          {navigation && navigation.length > 0 && (
            <nav
              aria-label={navLabel}
              className="hidden lg:block"
            >
              <ul className="flex items-center gap-2">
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
            <div className="hidden lg:block">
              <SiteLink
                href={cta.href}
                className={buttonStyles("main-dark-flat")}
              >
                {cta.label}
              </SiteLink>
            </div>
          )}

          <MobileMenu
            navigation={navigation}
            cta={cta}
          />
        </div>
      </Container>
    </header>
  );
}
