import { HTMLAttributes } from "react";
import { cn } from "../../lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  const hasCustomBackground = className?.includes("bg-");
  return <div className={cn("rounded-[28px] border border-orange-soft p-5 shadow-soft", !hasCustomBackground && "bg-white", className)} {...props} />;
}
