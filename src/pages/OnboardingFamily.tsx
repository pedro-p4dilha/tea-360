import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input, Select } from "../components/ui/Form";
import { keys, storage } from "../lib/storage";
import { FamilyProfile } from "../types";

const needs = ["Comunicação", "Socialização", "Comportamento", "Alimentação", "Sono", "Rotina", "Escola", "Terapias", "Direitos e benefícios", "Apoio emocional da família"];
const goals = ["Encontrar profissionais", "Organizar plano de cuidado", "Entender melhor o TEA", "Acompanhar evolução", "Conectar com outras famílias"];

export function OnboardingFamily() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FamilyProfile>({ guardian: "", city: "", state: "", phone: "", childName: "", age: "", diagnosis: "Em avaliação", supportLevel: "", needs: [], goal: goals[0] });
  const set = (patch: Partial<FamilyProfile>) => setForm({ ...form, ...patch });
  function finish() { storage.set(keys.family, form); navigate("/app/dashboard"); }
  return (
    <div className="min-h-screen bg-orange-warm p-4 sm:p-8">
      <div className="mx-auto grid max-w-3xl gap-6"><Header title="Onboarding da família" subtitle={`Etapa ${step} de 4`} />
        <Card className="grid gap-4">
          {step === 1 && <><Input label="Nome do responsável" value={form.guardian} onChange={(e) => set({ guardian: e.target.value })} /><Input label="Cidade" value={form.city} onChange={(e) => set({ city: e.target.value })} /><Input label="Estado" value={form.state} onChange={(e) => set({ state: e.target.value })} /><Input label="Telefone" value={form.phone} onChange={(e) => set({ phone: e.target.value })} /></>}
          {step === 2 && <><Input label="Nome da pessoa com TEA" value={form.childName} onChange={(e) => set({ childName: e.target.value })} /><Input label="Idade" value={form.age} onChange={(e) => set({ age: e.target.value })} /><Select label="Diagnóstico confirmado?" value={form.diagnosis} onChange={(e) => set({ diagnosis: e.target.value })}><option>Sim</option><option>Não</option><option>Em avaliação</option></Select><Input label="Nível de suporte, se souber" value={form.supportLevel} onChange={(e) => set({ supportLevel: e.target.value })} /></>}
          {step === 3 && <fieldset className="grid gap-3"><legend className="font-black text-ink">Principais necessidades</legend><div className="grid gap-2 sm:grid-cols-2">{needs.map((n) => <label key={n} className="rounded-2xl bg-orange-warm p-3"><input className="mr-2" type="checkbox" checked={form.needs.includes(n)} onChange={(e) => set({ needs: e.target.checked ? [...form.needs, n] : form.needs.filter((x) => x !== n) })} />{n}</label>)}</div></fieldset>}
          {step === 4 && <Select label="Objetivo principal" value={form.goal} onChange={(e) => set({ goal: e.target.value })}>{goals.map((g) => <option key={g}>{g}</option>)}</Select>}
          <div className="flex justify-between gap-3"><Button variant="secondary" disabled={step === 1} onClick={() => setStep(step - 1)}>Voltar</Button>{step < 4 ? <Button onClick={() => setStep(step + 1)}>Avançar</Button> : <Button onClick={finish}>Finalizar</Button>}</div>
        </Card>
      </div>
    </div>
  );
}
