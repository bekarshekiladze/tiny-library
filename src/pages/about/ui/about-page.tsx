import Image from "next/image";
import heroImage from "@public/images/hero-image-square.webp";
import { FlagIcon, GlobeIcon, StackIcon } from "@/shared/ui/icons";
import { buttonStyles, Separator } from "@/shared/ui";

import logo from "@public/images/tinylibrary-logo.png";
import Link from "next/link";
import { ROUTES } from "@/shared/config";

export const AboutPage = () => {
  return (
    <div className="flex flex-col gap-y-5 mb-7">
      {/* hero section */}
      <section className="lg:items-center lg:content-center lg:gap-x-25 lg:grid lg:grid-cols-2 lg:p-10 px-5">
        {/* hero image */}
        <div className="shrink-0 grow-0">
          <Image
            src={heroImage}
            alt="3d statuettes"
            loading="eager"
            priority
            className="mx-auto rounded-xs xl:w-156.75 h-auto object-cover"
          />
        </div>
        {/* hero text */}
        <div className="space-y-5 py-5">
          {/* eyebrow heading */}
          <p className="font-secondary font-medium uppercase leading-none">
            About Tiny Library
          </p>
          {/* title */}
          <h1 className="font-primary font-bold text-[40px] lg:text-[56px] leading-none">
            Small shelf, big impact
          </h1>
          {/* info text */}
          <p className="font-secondary text-[24px] lg:text-[28px] leading-none">
            Tiny Library started as a simple idea: make it easier for curious
            readers to actually find books they’ll love, not just scroll endless
            lists. Every title here is chosen with care, not algorithms.
          </p>
          <div className="lg:mt-18 text-center">
            <Link
              href={ROUTES.contact}
              className={buttonStyles({
                variant: "outline",
              })}
            >
              contact us
            </Link>
          </div>
        </div>
      </section>

      {/* Separator */}
      <Separator className="my-0" bleed/>

      {/* Benefits section */}
      <section className="flex lg:flex-row flex-col gap-12 px-5">
        {/* single benefit */}
        <div className="space-y-4.5">
          {/* title */}
          <div className="flex items-center gap-1.5">
            <StackIcon />
            <h3 className="font-bold text-[28px] leading-none">
              Curated, not crowded
            </h3>
          </div>
          {/* text */}
          <p className="text-[20px] leading-none">
            Access our vast library of community-created 3D models, from
            practical tools to artistic creations.
          </p>
        </div>

        <Separator
          className="hidden lg:block bg-linear-to-b from-0% from-black to-[#777777] to-[51.5%]"
          orientation="vertical"
        />

        {/* single benefit */}
        <div className="space-y-4.5">
          {/* title */}
          <div className="flex items-center gap-1.5">
            <GlobeIcon />
            <h3 className="font-bold text-[28px] leading-none">
              Easy to browse
            </h3>
          </div>
          {/* text */}
          <p className="text-[20px] leading-none">
            Clear categories and simple descriptions make it quick to choose
            what you actually want to read next.
          </p>
        </div>

        <Separator
          className="hidden lg:block bg-linear-to-b from-0% from-black to-[#777777] to-[51.5%]"
          orientation="vertical"
        />

        {/* single benefit */}
        <div className="space-y-4.5">
          {/* title */}
          <div className="flex items-center gap-1.5">
            <FlagIcon />
            <h3 className="font-bold text-[28px] leading-none">
              Readers first
            </h3>
          </div>
          {/* text */}
          <p className="text-[20px] leading-none">
            Every part of Tiny Library is designed to help you spend less time
            searching and more time reading.
          </p>
        </div>
      </section>

      {/* Separator */}
      <Separator className="my-0" bleed/>

      {/* vision section */}
      <section className="flex flex-col gap-y-5 lg:gap-y-4.5 mx-auto p-5 max-w-200">
        {/* title */}
        <h3 className="font-bold text-[40px] lg:text-[56px] leading-none">
          Our ethos
        </h3>
        <p className="text-[24px] leading-none">
          At Tiny Library, we believe a good book shouldn’t be hard to find.
          Our ethos is to create a small, carefully curated space
          where every title earns its place on
          the shelf and readers can trust that anything they pick up is
          worth their time.
        </p>
        <Separator className="mx-auto my-5 w-full max-w-61.25" bleed={false} />
        <p className="text-[24px] leading-none">
          Instead of overwhelming you with thousands of options, Tiny Library
          focuses on a modest collection that feels personal and approachable.
          We want readers to feel like they’ve stepped into a cosy,
          well‑loved library where someone has already done
          the hard work of sorting through the noise.
        </p>
      </section>

      <footer className="max-lg:hidden mx-auto">
        <Image
          src={logo}
          alt=""
          sizes="254px"
          className="w-63.5 h-50 object-cover"
        />
      </footer>
    </div>
  );
};
