import { ArrowRight, BookOpen, ChartNoAxesCombined, CheckCircle2, HeartHandshake, IdCard, MessageCircle, ShieldCheck, Users, Video } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo } from "../components/Logo";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";

const resources = [
  ["Rede de profissionais", Users], ["Plano de cuidado", HeartHandshake], ["Conteúdos confiáveis", BookOpen], ["Teleorientação", Video], ["Comunidade", MessageCircle], ["Evolução", ChartNoAxesCombined], ["Identificação digital", IdCard],
] as const;
const audiences = ["Famílias", "Profissionais", "Clínicas", "Escolas", "Empresas", "Instituições"];

export function Landing() {
  return (
    <div className="bg-white text-body">
      <header className="mx-auto flex max-w-7xl items-center justify-between p-5"><Logo /><Link to="/login"><Button>Comecar</Button></Link></header>
      <section className="hero-mesh">
        <div className="mx-auto grid min-h-[78vh] max-w-7xl items-center gap-10 px-5 py-12 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <Badge>HealthTech para jornadas neurodivergentes</Badge>
            <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-ink sm:text-6xl">Cuidado conectado para famílias que convivem com o TEA</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed">Uma plataforma para organizar informações, conectar profissionais, acompanhar a jornada e fortalecer a rede de apoio da família.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link to="/login"><Button>Começar jornada <ArrowRight size={18} /></Button></Link><a href="#recursos"><Button variant="secondary">Conhecer recursos</Button></a></div>
          </div>
          <div className="rounded-[36px] bg-white p-6 shadow-soft">
            <div className="grid gap-4">
              {["Organizar documentos", "Encontrar especialistas", "Acompanhar evolução", "Fortalecer rede de apoio"].map((item, i) => <div key={item} className="flex items-center gap-4 rounded-3xl bg-orange-warm p-4"><span className="grid h-12 w-12 place-items-center rounded-full bg-orange-brand font-black text-white">{i + 1}</span><strong className="text-ink">{item}</strong></div>)}
            </div>
            <div className="mt-4 rounded-[28px] bg-ink p-5 text-white shadow-soft"><p className="font-bold">Apoio claro, seguro e humano, sem prometer cura e sem substituir profissionais.</p></div>
          </div>
        </div>
      </section>
      <main className="mx-auto grid max-w-7xl gap-12 px-5 py-14">
        <section className="grid gap-5 lg:grid-cols-2">
          <Card><h2 className="text-3xl font-black text-ink">O problema</h2><p className="mt-3 leading-relaxed">Após suspeita ou diagnóstico, muitas famílias ficam sem direção, com dificuldade para encontrar profissionais, terapias, informação confiável e acompanhamento contínuo.</p></Card>
          <Card><h2 className="text-3xl font-black text-ink">A solução</h2><p className="mt-3 leading-relaxed">O TEA 360 organiza a jornada em um ecossistema digital de cuidado, conectando família, rede profissional, plano, conteúdos e comunidade.</p></Card>
        </section>
        <section id="recursos"><h2 className="text-3xl font-black text-ink">Recursos</h2><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{resources.map(([title, Icon]) => <Card key={title} className="hover:-translate-y-1 transition"><Icon className="text-orange-brand" /><h3 className="mt-4 font-black text-ink">{title}</h3><p className="mt-2 text-sm">Ferramenta pensada para apoiar decisões e próximos passos com clareza.</p></Card>)}</div></section>
        <section className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]"><div><h2 className="text-3xl font-black text-ink">Para quem é</h2><p className="mt-3">A plataforma foi desenhada para articular cuidado entre pessoas, serviços e instituições.</p></div><div className="grid gap-3 sm:grid-cols-3">{audiences.map((a) => <Card key={a} className="p-4"><CheckCircle2 className="text-care" /><strong className="mt-3 block text-ink">{a}</strong></Card>)}</div></section>
        <Card className="bg-ink text-white"><ShieldCheck className="text-orange-brand" /><h2 className="mt-3 text-3xl font-black">ESG e impacto</h2><p className="mt-3 max-w-3xl">Inclusão, acesso, educação, saúde e bem-estar em uma experiência acessível para famílias e redes de apoio.</p></Card>
        <section className="rounded-[36px] bg-orange-brand p-8 text-white shadow-soft"><h2 className="text-3xl font-black">Comece criando sua jornada de cuidado</h2><p className="mt-2 max-w-2xl">Dados sensíveis devem ser tratados com segurança e consentimento do responsável.</p><Link to="/login"><Button variant="secondary" className="mt-5 text-orange-dark">Criar acesso</Button></Link></section>
      </main>
      <footer className="bg-orange-warm p-6 text-center text-sm">O TEA 360 é uma plataforma de apoio, organização e conexão. Não substitui diagnóstico, tratamento, consulta médica, terapia ou acompanhamento profissional.</footer>
    </div>
  );
}
