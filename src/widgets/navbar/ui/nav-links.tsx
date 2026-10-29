"use client";

import { ROUTES } from "@/shared/config/routes";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: ROUTES.books, label: "books" },
  { href: ROUTES.about, label: "about" },
];

export const NavLinks = () => {
  const pathname = usePathname();
  return (
    <>
      {NAV_LINKS.map((item) => {
        const isActive = pathname?.startsWith(item.href);
        return (
          <Link
            className={`py-2 font-semibold uppercase leading-none ${isActive ? "text-accent shadow-[inset_0_-1px_0_currentColor]" : "text-muted"}`}
            key={item.href}
            href={item.href}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
};
