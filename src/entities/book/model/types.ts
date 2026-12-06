export type BookType = {
  id: number;
  name: string;
  author:string;
  likes: number;
  image: string;
  category: string;
  dateAdded: string;
};

export type GetBooksProps = {
  category?: string;
  query?: string;
};