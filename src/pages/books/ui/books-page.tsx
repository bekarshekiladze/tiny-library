import { getBooks } from "@/entities/book";
import { BooksGrid } from "@/widgets/books-grid/ui/books-grid";

export const BooksPage = async () => {
  const books = await getBooks({});

  return (
    <div className="space-y-3">
      <section className="py-5">
        <h1 className="font-bold text-[32px] leading-none">Books</h1>
      </section>
      <BooksGrid books={books} />
    </div>
  );
};
