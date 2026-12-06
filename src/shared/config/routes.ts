export const ROUTES = {
  home: "/",
  books: "/books",
  about: "/about",
  contact: "/about/contact",
  book: (id: number | string) => `/books/${id}`,
  category: (slug: string) => `/books/categories/${slug}`,
};
