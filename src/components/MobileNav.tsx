import { BookOpen, ChartNoAxesCombined, FileText, HeartHandshake, Home, IdCard, LayoutDashboard, ShoppingBag, Users } from "lucide-react";
import { NavLink } from "react-router-dom";

const items = [
  ["/app/dashboard", LayoutDashboard, "Início"],
  ["/app/profissionais", Users, "Rede"],
  ["/app/plano", HeartHandshake, "Plano"],
  ["/app/conteudos", BookOpen, "Ler"],
  ["/app/ebook", FileText, "E-book"],
  ["/app/produtos", ShoppingBag, "Loja"],
  ["/app/progresso", ChartNoAxesCombined, "Dados"],
  ["/app/identificacao", IdCard, "ID"],
  ["/app/comunidade", Home, "Grupo"],
] as const;

export function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-4 gap-1 border-t border-orange-soft bg-white/95 px-2 py-2 shadow-soft sm:grid-cols-8 lg:hidden" aria-label="Navegação mobile">
      {items.map(([to, Icon, label]) => (
        <NavLink key={to} to={to} className={({ isActive }) => `grid place-items-center gap-1 rounded-2xl py-2 text-[11px] font-bold ${isActive ? "bg-orange-brand text-white" : "text-body"}`}>
          <Icon size={18} /><span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
