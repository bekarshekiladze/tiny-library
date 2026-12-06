import { ROUTES } from "@/shared/config/routes";
import { BookType } from "../model/types";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/shared/ui";
import { Likes } from "./likes";

type BookCardProps = {
  card: BookType;
};

export const BookCard = ({ card }: BookCardProps) => {
  const { name, likes, id, author, category } = card;
  return (
    <article className="border border-neutral-400 rounded-[10px]">
      <Link href={ROUTES.book(id)} className="block">
        <Image
          alt={name}
          src={"/images/hero-image-square.webp"}
          width={362}
          height={362}
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="rounded-t-[9px] w-full object-cover"
        />
        <div className="space-y-4.5 p-4">
          <h3 className="font-bold text-foreground">{name}</h3>
          <p>{author}</p>
          <Badge>{category}</Badge>
          <Likes count={likes} />
        </div>
      </Link>
    </article>
  );
};
