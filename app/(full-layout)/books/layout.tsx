import { BooksSidebar } from "@/widgets/books-sidebar";
import { ReactNode } from "react";

const BooksLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="items-start gap-x-12.5 lg:gap-x-25 grid md:grid-cols-[auto_1fr] wrapper">
      <BooksSidebar className="top-0 sticky flex flex-col md:justify-center min-w-35 md:min-h-[calc(100vh-60px)] lg:min-h-[calc(100vh-87px)]"/>
      {children}
    </div>
  );
};

export default BooksLayout;
