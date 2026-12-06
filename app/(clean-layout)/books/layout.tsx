import { NavBar } from "@/widgets/navbar";

export default function CleanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="wrapper">
      <NavBar className="max-md:hidden" />
      <main>{children}</main>
    </div>
  );
}
