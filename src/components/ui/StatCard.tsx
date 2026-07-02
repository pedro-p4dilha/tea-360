import { LucideIcon } from "lucide-react";
import { Card } from "./Card";

export function StatCard({ title, value, icon: Icon }: { title: string; value: string; icon: LucideIcon }) {
  return <Card className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-soft text-orange-dark"><Icon /></span><div><p className="text-sm font-semibold text-body">{title}</p><strong className="text-2xl text-ink">{value}</strong></div></Card>;
}
