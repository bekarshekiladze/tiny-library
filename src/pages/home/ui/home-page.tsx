import Image from "next/image";

import heroImage from "@public/images/hero-image.webp";
import Link from "next/link";
import { ROUTES } from "@/shared/config";
import { buttonStyles } from "@/shared/ui";

export const HomePage = () => {
  return (
    <section className="flex md:flex-row flex-col md:justify-center md:items-center md:gap-10 lg:gap-25 wrapper">
      {/* hero banner */}
      <div className="space-y-10 px-5 md:px-0 py-10 md:py-0 max-w-150">
        <div className="space-y-5">
          {/* eyebrow heading */}
          <p className="hidden lg:block font-medium uppercase leading-none">
            Browse books
          </p>
          {/* title */}
          <h1 className="font-bold text-[40px] lg:text-[56px] leading-none">
            Find your next favourite book
          </h1>
          {/* subtitle */}
          <p className="text-[24px] lg:text-[28px] leading-none">
            Tiny Library is a cosy corner of the web where readers discover
            hand‑picked titles across every genre, from timeless classics to
            hidden indie gems.
          </p>
        </div>
        {/* cta */}
        <Link
          href={ROUTES.books}
          className={buttonStyles({ variant: "outline" })}
        >
          Browse BOOKS
        </Link>
      </div>
      {/* heroimage */}
      <div className="lg:shrink-0">
        <Image
          src={heroImage}
          alt="3d statuettes"
          loading="eager"
          placeholder="blur"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="mx-auto xl:w-156.75 h-auto"
        />
      </div>
    </section>
  );
};
