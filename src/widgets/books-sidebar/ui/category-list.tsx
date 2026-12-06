"use client";

import { BookCategory } from "@/entities/book-categories";
import { ROUTES } from "@/shared/config/routes";
import { useDragScroll } from "@/shared/lib";
import { cn } from "cn";
import Link from "next/link";
import { usePathname } from "next/navigation";

type CategoryListProps = {
  categories: BookCategory[];
};

export const CategoryList = ({ categories }: CategoryListProps) => {
  const pathName = usePathname();
  const navRef = useDragScroll<HTMLElement>();

  const linksList = [
    { href: ROUTES.books, label: "All" },
    ...categories.map(({ slug, label }) => ({
      href: ROUTES.category(slug),
      label,
    })),
  ];

  return (
    <nav
      ref={navRef}
      className={cn(
        "w-full overflow-auto md:overflow-visible scrollbar-hide",
        "select-none pointer-fine:cursor-grab pointer-fine:active:cursor-grabbing",
      )}
    >
      <ul className="flex md:flex-col gap-x-4 gap-y-5 whitespace-nowrap">
        {linksList.map(({ href, label }) => {
          const isActive = pathName === href;

          return (
            <li key={href}>
              <Link
                draggable={false}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className="text-muted aria-[current=page]:text-accent uppercase leading-none"
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
