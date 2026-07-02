import { Button } from "./ui/Button";
import { Card } from "./ui/Card";

export function EmptyState({ title, text, action, onClick }: { title: string; text: string; action?: string; onClick?: () => void }) {
  return <Card className="text-center"><h3 className="text-xl font-black text-ink">{title}</h3><p className="mx-auto mt-2 max-w-xl text-body">{text}</p>{action && <Button onClick={onClick} className="mt-4">{action}</Button>}</Card>;
}
