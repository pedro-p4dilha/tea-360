import { BookOpen, CalendarHeart, ChartNoAxesCombined, ClipboardList, FileText, HeartHandshake, Home, IdCard, LayoutDashboard, ShoppingBag, Users } from "lucide-react";
import { NavLink } from "react-router-dom";
import { Logo } from "./Logo";

const items = [
  ["/app/dashboard", LayoutDashboard, "Início"],
  ["/app/avaliacao", ClipboardList, "Avaliação"],
  ["/app/profissionais", Users, "Profissionais"],
  ["/app/teleorientacao", CalendarHeart, "Teleorientação"],
  ["/app/plano", HeartHandshake, "Plano de Cuidado"],
  ["/app/conteudos", BookOpen, "Conteúdos"],
  ["/app/ebook", FileText, "E-book"],
  ["/app/produtos", ShoppingBag, "Produtos"],
  ["/app/progresso", ChartNoAxesCombined, "Progresso"],
  ["/app/comunidade", Home, "Comunidade"],
  ["/app/identificacao", IdCard, "Identificação Digital"],
] as const;

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 overflow-y-auto border-r border-orange-soft bg-white p-5 lg:block">
      <Logo />
      <nav className="mt-8 grid gap-2" aria-label="Navegação principal">
        {items.map(([to, Icon, label]) => (
          <NavLink key={to} to={to} className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 font-semibold ${isActive ? "bg-orange-brand text-white" : "text-body hover:bg-orange-warm"}`}>
            <Icon size={20} /> {label}
          </NavLink>
        ))}
      </nav>
      <p className="mt-8 rounded-2xl bg-orange-warm p-4 text-xs leading-relaxed text-body">O TEA 360 apoia organização e conexão. Não substitui diagnóstico, tratamento, consulta, terapia ou acompanhamento profissional.</p>
    </aside>
  );
}
