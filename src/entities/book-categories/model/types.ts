export type BookCategory = {
  id: number;
  slug: string;
  label: string;
};

export type BookCategoriesData = {
  categories: BookCategory[];
};
