import Image from "next/image";
import logo from "@public/images/tinylibrary-logo.png";
import { Separator } from "@/shared/ui";

export const ContactPage = () => {
  return (
    <>
      <section className="py-5 lg:py-10">
        <article className="mx-auto max-w-150">
          {/* title */}
          <header className="space-y-5">
            {/* eyebrow heading */}
            <p className="font-secondary font-medium uppercase leading-none">
              Ways to reach us
            </p>
            {/* title */}
            <h1 className="font-primary font-bold text-[40px] lg:text-[56px] leading-none">
              Contact
            </h1>
          </header>
          {/* list */}
          <ul className="my-5 pl-10 text-[24px] lg:text-[28px] leading-none list-disc">
            <li>Book suggestions: Tell us what we should add to the shelf.</li>
            <li>
              Corrections: Spotted an error? Let us know so we can fix it.
            </li>
            <li>
              Careers: Interested in joining Tiny Library? Send a short note and
              we’ll get back to you.
            </li>
          </ul>
          {/* email */}
          <div className="text-[28px] leading-none">
            <p>Email: hello@tinylibrary.example</p>
            <br />
            <p>
              We’re a small team, so we don’t list a phone number—email is best.
            </p>
          </div>
        </article>
      </section>
      <Separator bleed/>
      <footer className="max-lg:hidden pt-3.5">
        <Image
          src={logo}
          alt=""
          sizes="254px"
          className="mx-auto w-63.5 h-50 object-cover"
        />
      </footer>
    </>
  );
};
