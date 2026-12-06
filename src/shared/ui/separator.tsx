import React from "react";

type SeparatorProps = {
  className?: string;
  bleed?: boolean;
  orientation?: "horizontal" | "vertical";
};

export const Separator = ({
  className = "",
  bleed = false,
  orientation = "horizontal",
}: SeparatorProps) => {
  const isVertical = orientation === "vertical";
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={`shrink-0 bg-light-gray ${isVertical ? "w-px self-stretch" : "h-px"} ${bleed && !isVertical ? "mx-[calc(50%-50vw)]" : ""} ${className}`}
    />
  );
};
