"use client";

import Form from "next/form";
import { usePathname } from "next/navigation";

type BookSearchProps = {
  query?: string | string[] | undefined;
};

export const BookSearch = ({ query }: BookSearchProps) => {
  const pathName = usePathname();

  return (
    <Form action={pathName || "/"}>
      <label htmlFor="search" className="sr-only">
        Search Books
      </label>
      <input
        type="search"
        name="query"
        placeholder="Search Models"
        id="search"
        className="block md:ml-auto px-4.5 py-3.5 border border-muted rounded-[999px] w-full md:max-w-75"
        autoComplete="off"
        defaultValue={query}
      />
    </Form>
  );
};
