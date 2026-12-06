import { HeartIcon } from "@/shared/ui/icons";

type LikesProps = {
  count: number;
  size?: "sm" | "lg";
};

export const Likes = ({ count = 0, size = "sm" }: LikesProps) => {
  const isLarge = size === "lg";

  return (
    <div
      className={`flex items-center gap-1.5 text-neutral-400 leading-none ${isLarge && "text-[24px]"}`}
    >
      <HeartIcon className={`${isLarge && "w-8 h-8"}`} />
      {count}
    </div>
  );
};
