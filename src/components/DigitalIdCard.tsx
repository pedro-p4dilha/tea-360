import { IdCard } from "lucide-react";
import { Card } from "./ui/Card";

export function DigitalIdCard({ data }: { data: Record<string, string> }) {
  return (
    <Card className="bg-gradient-to-br from-white to-orange-warm">
      <div className="flex items-center justify-between gap-4"><h3 className="text-2xl font-black text-ink">Carteira TEA 360</h3><IdCard className="text-orange-brand" /></div>
      <div className="mt-5 grid gap-3 text-sm">
        {Object.entries(data).filter(([, v]) => v).map(([k, v]) => <p key={k}><strong className="text-ink">{k}:</strong> {v}</p>)}
      </div>
      <div className="mt-5 grid h-32 w-32 grid-cols-5 gap-1 rounded-2xl bg-white p-3 shadow-inner" aria-label="QR Code visual sem funcao real">
        {Array.from({ length: 25 }).map((_, i) => <span key={i} className={(i % 2 === 0 || i % 7 === 0) ? "rounded bg-ink" : "rounded bg-orange-soft"} />)}
      </div>
    </Card>
  );
}
