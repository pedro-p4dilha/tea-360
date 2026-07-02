import { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

export function Input({ label, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return <label className="grid gap-2 text-sm font-semibold text-ink">{label}<input className="min-h-11 rounded-2xl border border-slate-200 px-4 text-body focus:border-orange-brand" {...props} /></label>;
}

export function Select({ label, children, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  return <label className="grid gap-2 text-sm font-semibold text-ink">{label}<select className="min-h-11 rounded-2xl border border-slate-200 px-4 text-body focus:border-orange-brand" {...props}>{children}</select></label>;
}

export function Textarea({ label, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return <label className="grid gap-2 text-sm font-semibold text-ink">{label}<textarea className="min-h-28 rounded-2xl border border-slate-200 px-4 py-3 text-body focus:border-orange-brand" {...props} /></label>;
}
