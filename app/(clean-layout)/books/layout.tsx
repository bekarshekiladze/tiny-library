import { NavBar } from "@/widgets/navbar";

export default function CleanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <NavBar className="max-md:hidden wrapper" />
      <main className="wrapper">{children}</main>
    </>
  );
}
