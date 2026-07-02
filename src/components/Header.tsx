import { Bell, LogOut, ShoppingCart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { keys, storage } from "../lib/storage";
import { Button } from "./ui/Button";

export function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  const navigate = useNavigate();
  function logout() {
    storage.remove(keys.session);
    navigate("/login");
  }
  return (
    <header className="flex flex-col gap-4 rounded-[28px] bg-white p-5 shadow-soft sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-black text-ink sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 max-w-3xl text-body">{subtitle}</p>}
      </div>
      <div className="flex gap-2">
        <Link to="/app/carrinho">
          <Button variant="secondary" className="h-11 w-11 p-0" aria-label="Carrinho"><ShoppingCart size={19} /></Button>
        </Link>
        <Button variant="secondary" className="h-11 w-11 p-0" aria-label="Notificacoes"><Bell size={19} /></Button>
        <Button variant="ghost" onClick={logout}><LogOut size={18} /> Sair</Button>
      </div>
    </header>
  );
}
