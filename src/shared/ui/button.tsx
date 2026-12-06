import { cn } from "cn";
import { ComponentProps } from "react";

const base =
  "inline-flex items-center justify-center p-3 border-2 border-foreground " +
  "text-[20px] font-semibold uppercase leading-none cursor-pointer transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants = {
  outline: "text-foreground hover:bg-foreground hover:text-background",
  solid: "bg-foreground text-background hover:opacity-85",
};

type ButtonStyleProps = {
  variant?: keyof typeof variants;
  className?: string;
};

export const buttonStyles = ({
  variant = "outline",
  className,
}: ButtonStyleProps) => cn(base, variants[variant], className);

type ButtonProps = ComponentProps<"button"> & ButtonStyleProps;

export const Button = ({
  variant,
  className,
  type = "button",
  ...props
}: ButtonProps) => (
  <button
    type={type}
    className={buttonStyles({ variant, className })}
    {...props}
  />
);
