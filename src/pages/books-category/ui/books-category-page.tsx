import { getBooks } from "@/entities/book";
import { getCategoryBySlug } from "@/entities/book-categories";
import { BookSearch } from "@/features/book-search";
import { BooksGrid } from "@/widgets/books-grid/ui/books-grid";

type BookCategoryPageProps = {
  params: Promise<{ categoryName: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export const BooksCategoryPage = async ({
  params,
  searchParams,
}: BookCategoryPageProps) => {
  const { categoryName } = await params;

  const { slug } = await getCategoryBySlug(categoryName);
  const { query: rawQuery } = await searchParams;
  const query = typeof rawQuery === "string" ? rawQuery.trim() : "";

  const books = await getBooks({ category: slug, query });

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
