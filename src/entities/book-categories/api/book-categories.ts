import { fakeDelay } from "@/shared/api";
import { BookCategory } from "../model/types";

import BookCategories from "@public/data/bookcategories.json";

export const getAllCategories = async (): Promise<BookCategory[]> => {
  await fakeDelay();
  return BookCategories;
};

export const getCategoryBySlug = async (
  slug: string,
): Promise<BookCategory> => {
  await fakeDelay();
  const category = BookCategories.find((c) => c.slug === slug);
  if (!category) {
    throw new Error(`Category with slug ${slug} not found`);
  }
  return category;
};

export const getDisplayNameFromSlug = async (slug: string): Promise<string> => {
  await fakeDelay();
  const category = await getCategoryBySlug(slug);
  return category.label;
};
