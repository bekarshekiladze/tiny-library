"use client";

import { ROUTES } from "@/shared/config/routes";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLink = {
  href: string;
  label: string;
  subLink?: { href: string; label: string };
};

const NAV_LINKS: NavLink[] = [
  { href: ROUTES.books, label: "books" },
  {
    href: ROUTES.about,
    label: "about",
    subLink: { href: ROUTES.contact, label: "contact" },
  },
];

const isInSection = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

export const NavLinks = () => {
  const pathname = usePathname();
  return (
    <>
      {NAV_LINKS.map((item) => {
        const isActive = pathname?.startsWith(item.href);
        const showSub =
          item.subLink && pathname && isInSection(pathname, item.subLink.href);

        return (
          <Link
            className={`py-2 font-semibold uppercase leading-none ${isActive ? "text-accent shadow-[inset_0_-1px_0_currentColor]" : "text-muted"}`}
            key={item.href}
            href={item.href}
          >
            {item.label}
            {showSub && (
              <>
                <span aria-hidden="true">&nbsp;:&nbsp;</span>
                {item.subLink!.label}
              </>
            )}
          </Link>
        );
      })}
    </>
  );
};
