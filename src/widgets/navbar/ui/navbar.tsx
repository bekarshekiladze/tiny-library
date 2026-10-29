import Link from "next/link";
import { NavLinks } from "./nav-links";
import NavLogo from "@public/images/tinylibrary-logo.png";
import Image from "next/image";

export const NavBar = ({ className }: { className?: string }) => {
  return (
    <header
      className={`wrapper h-18.25 flex items-center  lg:gap-1.5 lg:h-35.5 ${className}`}
    >
      <Link href={"/"}>
        <Image
          src={NavLogo}
          alt="Tiny Library"
          loading="eager"
          sizes="(min-width: 1024px) 178px, 80px"
          className="w-20 lg:w-44.5 h-auto"
        />
      </Link>
      <nav className="flex justify-end gap-10 grow">
        <NavLinks />
      </nav>
    </header>
  );
};
