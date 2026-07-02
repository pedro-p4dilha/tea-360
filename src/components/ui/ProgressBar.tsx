export function ProgressBar({ value, label }: { value: number; label: string }) {
  return (
    <div className="grid gap-2">
      <div className="flex justify-between text-sm font-semibold"><span>{label}</span><span>{value}%</span></div>
      <div className="h-3 rounded-full bg-orange-soft"><div className="h-full rounded-full bg-orange-brand" style={{ width: `${value}%` }} /></div>
    </div>
  );
}
