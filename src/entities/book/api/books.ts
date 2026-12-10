import { fakeDelay } from "@/shared/api";
import { BookType, GetBooksProps } from "../model/types";
import booksData from "@public/data/books.json";

export const getBooks = async ({
  category,
  query,
}: GetBooksProps): Promise<BookType[]> => {
  await fakeDelay();
  const q = query?.trim().toLowerCase();

  return booksData.filter(
    (book) =>
      (!category || book.category === category) &&
      (!q || book.name.toLowerCase().includes(q)),
  );
};

export const getBookById = async (id: string | number): Promise<BookType> => {
  await fakeDelay();
  const foundBook = booksData.find(
    (book) => book.id.toString() === id.toString(),
  );

  if (!foundBook) {
    throw new Error(`Book with id ${id} not found`);
  }

  return foundBook;
};
