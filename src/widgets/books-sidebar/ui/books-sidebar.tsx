import { cn } from "cn";
import { CategoryList } from "./category-list";
import { getAllCategories } from "@/entities/book-categories";

type BooksSidebarProps = {
  className?: string;
};

export const BooksSidebar = async ({ className }: BooksSidebarProps) => {
  const categories = await getAllCategories();
  return (
    <aside className={cn("bg-white py-3 md:py-0", className)}>
      <CategoryList categories={categories} />
    </aside>
  );
};
