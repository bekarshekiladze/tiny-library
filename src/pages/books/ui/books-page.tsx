import { getBooks } from "@/entities/book";
import { getCategoryBySlug } from "@/entities/book-categories";
import { BookSearch } from "@/features/book-search";
import { BooksGrid } from "@/widgets/books-grid/ui/books-grid";

type BookPageProps = {
  params: Promise<{ categoryName: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export const BooksPage = async ({ params, searchParams }: BookPageProps) => {
  const { query: rawQuery } = await searchParams;
  const query = typeof rawQuery === "string" ? rawQuery.trim() : "";

  const books = await getBooks({ query });

  return (
    <div className="space-y-3">
      <section className="flex justify-between py-5">
        <h1 className="font-bold text-[32px] leading-none">Books</h1>
        <BookSearch query={query} />
      </section>
      <BooksGrid books={books} />
    </div>
  );
};
