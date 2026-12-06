import { NavBar } from "@/widgets/navbar";

export default function FullLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="lg:space-y-10 wrapper">
      <NavBar />
      <main>{children}</main>
    </div>
  );
}
