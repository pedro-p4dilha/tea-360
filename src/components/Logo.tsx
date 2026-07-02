import { Link } from "react-router-dom";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="TEA 360 início">
      <span className="relative grid h-11 w-11 place-items-center rounded-full bg-orange-brand text-white shadow-soft">
        <span className="absolute h-5 w-5 rounded-full border-2 border-white/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-white" />
      </span>
      <span className="text-xl font-black tracking-normal text-ink">TEA <span className="text-orange-brand">360</span></span>
    </Link>
  );
}
