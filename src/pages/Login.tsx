import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Logo } from "../components/Logo";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input, Select } from "../components/ui/Form";
import { keys, storage } from "../lib/storage";
import { AccessType } from "../types";

const accessOptions: Array<{ type: AccessType; title: string; description: string }> = [
  { type: "familia", title: "Entrar como família", description: "Plano, conteúdos e rede de apoio." },
  { type: "profissional", title: "Entrar como profissional", description: "Painel de parceiro e solicitações." },
  { type: "empresa", title: "Empresa parceira", description: "Cadastre produtos, acompanhe pedidos e venda soluções para famílias e profissionais da rede TEA 360." },
];

export function Login() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState<AccessType>("familia");
  const [ok, setOk] = useState(false);
  const [error, setError] = useState("");

  function submit() {
    if (!name || !email || !ok) {
      setError("Preencha nome, e-mail e aceite a LGPD para continuar.");
      return;
    }
    storage.set(keys.session, { name, email, type });
    if (type === "empresa") navigate("/empresa/dashboard");
    else navigate(type === "familia" ? "/onboarding/familia" : "/profissional/dashboard");
  }

  return (
    <div className="hero-mesh grid min-h-screen place-items-center p-5">
      <Card className="w-full max-w-3xl">
        <Logo />
        <h1 className="mt-8 text-3xl font-black text-ink">Entre na sua jornada TEA 360</h1>
        <p className="mt-2 text-body">Use um acesso demonstrativo para família, profissional ou empresa.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {accessOptions.map((option) => (
            <button
              key={option.type}
              className={`rounded-[24px] border p-5 text-left transition hover:-translate-y-0.5 ${type === option.type ? "border-orange-brand bg-orange-warm shadow-soft" : "border-slate-200 bg-white"}`}
              onClick={() => setType(option.type)}
              type="button"
            >
              <strong className="text-ink">{option.title}</strong>
              <span className="mt-1 block text-sm text-body">{option.description}</span>
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-4">
          <Input label="Nome" value={name} onChange={(e) => setName(e.target.value)} />
          <Input label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Select label="Tipo de acesso" value={type} onChange={(e) => setType(e.target.value as AccessType)}>
            <option value="familia">Família</option>
            <option value="profissional">Profissional</option>
            <option value="empresa">Empresa</option>
          </Select>
          <label className="flex gap-3 text-sm text-body">
            <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
            Li e concordo com o uso dos meus dados para fins de organização da jornada de cuidado.
          </label>
          {error && <p className="rounded-2xl bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}
          <Button onClick={submit}>Continuar</Button>
        </div>
      </Card>
    </div>
  );
}
