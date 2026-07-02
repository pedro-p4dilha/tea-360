import { ContentItem } from "../types";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";

export function ContentCard({ item, onRead }: { item: ContentItem; onRead: () => void }) {
  const levelLabel = item.level === "basico" ? "básico" : "intermediário";
  return <Card className="grid gap-3"><div className="flex flex-wrap gap-2"><Badge>{item.category}</Badge><Badge className="bg-sky-100 text-sky-800">{levelLabel}</Badge></div><h3 className="text-xl font-black text-ink">{item.title}</h3><p className="text-body">{item.summary}</p><p className="text-sm font-semibold text-body">{item.readTime} de leitura</p><Button variant="secondary" onClick={onRead}>Ler</Button></Card>;
}
