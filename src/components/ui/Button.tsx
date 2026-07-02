import { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" };

export function Button({ className, variant = "primary", ...props }: Props) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-5 py-2.5 font-semibold transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60",
        variant === "primary" && "bg-orange-brand text-white shadow-soft hover:bg-orange-dark",
        variant === "secondary" && "bg-white text-orange-dark ring-1 ring-orange-soft hover:bg-orange-warm",
        variant === "ghost" && "bg-transparent text-body hover:bg-orange-soft",
        className,
      )}
      {...props}
    />
  );
}
