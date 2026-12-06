import { getBookById } from "@/entities/book";
import { Likes } from "@/entities/book/ui/likes";
import { ROUTES } from "@/shared/config";
import { formatDate } from "@/shared/lib";
import { Badge } from "@/shared/ui";
import Image from "next/image";
import Link from "next/link";

export const BookDetailPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  const { image, name, likes, category, dateAdded, author } =
    await getBookById(id);

  return (
    <div className="md:grid md:grid-cols-12">
      {/* back to overview */}
      <nav className="md:hidden flex justify-center items-center h-15 font-semibold uppercase leading-none tracking-[5%]">
        <Link href={ROUTES.books}>back to overview</Link>
      </nav>
      {/* picture */}
      <div className="col-span-7 px-5 lg:px-10">
        <Image
          src={image}
          alt={name}
          width={902}
          height={902}
          loading="eager"
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="rounded-xs w-full h-auto object-cover"
        />
      </div>
      {/* info */}
      <div className="md:grid-rows-[auto_1fr] col-span-5 p-5 md:p-0 md:pr-5 lg:pr-10">
        <nav className="max-md:hidden font-semibold text-sm uppercase leading-none tracking-[5%]">
          <Link href={ROUTES.books}>back to overview</Link>
        </nav>
        <div className="flex flex-col justify-center gap-10 h-full">
          {/* text info */}
          <div className="space-y-4.5">
            {/* likes + title */}
            <div className="flex flex-col gap-1.5">
              <Likes count={likes} size="lg" />
              <h1 className="font-bold text-[32px] capitalize leading-none">
                {name}
              </h1>
            </div>
            {/* pill */}
            <Badge>
              <p className="capitalize">{category}</p>
            </Badge>
            <p className="text-[24px]">{author}</p>
          </div>
          {/* date */}
          <span className="leading-none">Added on {formatDate(dateAdded)}</span>
        </div>
      </div>
    </div>
  );
};
