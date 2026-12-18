import type { ComponentPropsWithRef } from "react";

type ButtonProps = ComponentPropsWithRef<"button"> & {
  variant?: "primary" | "secondary" | "accent";
};

export default function Button({
  type = "button",
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const appearances = {
    primary: "bg-ride-forest text-white enabled:hover:bg-ride-forest/90",
    secondary: "bg-ride-soft text-ride-forest enabled:hover:bg-ride-light",
    accent: "bg-ride-lime text-ride-forest enabled:hover:bg-ride-lime/80",
  };

  return (
    <button
      {...props}
      type={type}
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ride-forest disabled:cursor-not-allowed disabled:opacity-50 ${appearances[variant]} ${className}`}
    />
  );
}
