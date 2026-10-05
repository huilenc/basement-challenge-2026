import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.svg";
import { SITE_SETTINGS_QUERY_RESULT } from "@/sanity.types";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavLink } from "@/components/layout/NavLink";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { SiteLink } from "@/components/ui/SiteLink";

type Settings = NonNullable<SITE_SETTINGS_QUERY_RESULT>;

type HeaderProps = {
  navigation: Settings["navigation"];
  cta: Settings["navCta"];
};

export function Header({
  navigation,
  cta
}: HeaderProps) {
  return (
    <header className="sticky top-3 z-40 mt-3 md:top-[23px] md:mt-[23px]">
      <div className="mx-auto w-full max-w-359 px-3 md:px-8">
        <div className="relative flex h-10 items-center justify-between rounded-[10px] bg-bar pr-4 pl-2 shadow-bar backdrop-blur-md md:h-[50px] md:pl-4 lg:pr-[7.5px]">
          <Link
            href="/blog"
            aria-label="basement. blog, home"
            className="shrink-0"
          >
            <Image
              src={logo}
              alt=""
              priority
            />
          </Link>

          {navigation && navigation.length > 0 && (
            <nav
              aria-label="Main"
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
      </div>
    </header>
  );
}
