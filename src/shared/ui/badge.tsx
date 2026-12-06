import { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

export const Badge = ({ children, className }: BadgeProps) => {
  return (
    <span
      className={`p-2.5 border-neutral-400 border inline-block rounded-[9999px] leading-none ${className}`}
    >
      {children}
    </span>
  );
};
