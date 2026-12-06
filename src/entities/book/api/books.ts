 import { fakeDelay } from "@/shared/api";
import { BookType, GetBooksProps } from "../model/types";
import booksData from "@public/data/books.json";

export const getBooks = async ({
  category,
}: GetBooksProps): Promise<BookType[]> => {
  await fakeDelay();
  return booksData.filter((book) => !category || book.category === category);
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
