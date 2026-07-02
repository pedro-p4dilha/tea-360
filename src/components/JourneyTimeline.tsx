import { journey } from "../data/mockData";

export function JourneyTimeline() {
  return (
    <ol className="grid gap-3 md:grid-cols-4 xl:grid-cols-8">
      {journey.map((item, index) => (
        <li key={item} className="rounded-2xl border border-orange-soft bg-white p-4 text-center">
          <span className="mx-auto mb-2 grid h-8 w-8 place-items-center rounded-full bg-orange-brand text-sm font-black text-white">{index + 1}</span>
          <span className="text-sm font-bold text-ink">{item}</span>
        </li>
      ))}
    </ol>
  );
}
