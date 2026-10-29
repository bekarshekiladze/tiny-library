import { NavBar } from "@/widgets/navbar";

export default function FullLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <NavBar />
      <main>{children}</main>
    </>
  );
}
