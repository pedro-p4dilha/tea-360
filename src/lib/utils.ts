export function cn(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function todayPt() {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "short" }).format(new Date());
}

export function uid(prefix = "id") {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
