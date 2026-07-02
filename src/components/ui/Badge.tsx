import { HTMLAttributes } from "react";
import { cn } from "../../lib/utils";

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("inline-flex rounded-full bg-orange-soft px-3 py-1 text-xs font-bold text-orange-dark", className)} {...props} />;
}
