import { BookType } from "@/entities/book";
import { BookCard } from "@/entities/book/ui/book-card";

type BooksGridProps = {
  books: BookType[];
};

export const BooksGrid = ({ books }: BooksGridProps) => {
  return (
    <div className="gap-5 xl:gap-14 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {books.map((book) => (
        // <ModelCard key={product.id} product={product} />
        <BookCard key={book.id} card={book} />
      ))}
    </div>
  );
};
