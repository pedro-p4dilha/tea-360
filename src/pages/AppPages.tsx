import { useMemo, useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BarChart3, Boxes, Building2, Calendar, CheckCircle2, CreditCard, Download, Eye, FileText, LayoutDashboard, Mail, MessageCircle, Minus, Package, Plus, PlusCircle, Send, ShoppingBag, Store, Trash2, Users } from "lucide-react";
import { AssessmentForm } from "../components/AssessmentForm";
import { ContentCard } from "../components/ContentCard";
import { DigitalIdCard } from "../components/DigitalIdCard";
import { EmptyState } from "../components/EmptyState";
import { Header } from "../components/Header";
import { JourneyTimeline } from "../components/JourneyTimeline";
import { ProfessionalCard } from "../components/ProfessionalCard";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input, Select, Textarea } from "../components/ui/Form";
import { Modal } from "../components/ui/Modal";
import { ProgressBar } from "../components/ui/ProgressBar";
import { StatCard } from "../components/ui/StatCard";
import { contents, ebookTopics, groups, mockSalesSummary, posts as seedPosts, productCategories, professionals } from "../data/mockData";
import { addProduct, addShippingRequest, addToCart, createOrder, deleteProduct, generateCardNumber, getAutismIdCard, getCart, getCompanyOrders, getDigitalAutismProfile, getFamilyOrders, getProducts, keys, removeFromCart, saveAutismIdCard, saveDigitalAutismProfile, storage, updateCartQuantity, updateOrderStatus, updateProduct, updateProductStock } from "../lib/storage";
import { todayPt, uid } from "../lib/utils";
import { AccessType, Address, AssessmentResult, AutismIdCard, CartItem, CommunityPost, CompanyProfile, ContentItem, DigitalAutismProfile, FamilyContactRequest, FamilyProfile, OrderStatus, Product, Professional, SessionUser, ShippingRequest, WeeklyRecord } from "../types";

const defaultTasks = ["Criar rotina visual", "Registrar sinais de sobrecarga sensorial", "Organizar documentos médicos", "Agendar avaliação com profissional", "Separar dúvidas para próxima consulta"];

function sessionName() {
  return storage.get<SessionUser | null>(keys.session, null)?.name || "família";
}

export function FamilyDashboard() {
  const family = storage.get<FamilyProfile | null>(keys.family, null);
  return (
    <>
      <Header title={`Olá, ${sessionName()}`} subtitle="Sua jornada de cuidado organizada em um só lugar." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {["Próxima ação recomendada", "Plano de cuidado", "Profissionais indicados", "Conteúdos para sua jornada", "Evolução", "Comunidade"].map((title) => <Card key={title} className="hover:-translate-y-1 transition"><Badge>{family?.childName || "Jornada"}</Badge><h2 className="mt-3 text-xl font-black text-ink">{title}</h2><p className="mt-2 text-sm">Acompanhe esse ponto com informações simples e próximos passos claros.</p></Card>)}
      </div>
      <Card><h2 className="mb-5 text-2xl font-black text-ink">Timeline da jornada</h2><JourneyTimeline /></Card>
    </>
  );
}

export function AssessmentPage() {
  const [result, setResult] = useState(storage.get<AssessmentResult | null>(keys.assessment, null));
  return (
    <>
      <Header title="Avaliação inicial" subtitle="Triagem não diagnóstica para organizar informações da jornada." />
      <Card className="bg-sky-50"><strong className="text-ink">Aviso importante:</strong> Esta avaliação não substitui diagnóstico ou orientação médica. Ela serve apenas para organizar informações e direcionar a jornada de cuidado.</Card>
      <AssessmentForm onDone={setResult} />
      {result && <Card><h2 className="text-2xl font-black text-ink">Resumo visual</h2><div className="mt-5 grid gap-4">{Object.entries(result.scores).map(([area, score]) => <ProgressBar key={area} label={area} value={score * 20} />)}</div><h3 className="mt-6 font-black text-ink">Prioridades sugeridas</h3><div className="mt-2 flex flex-wrap gap-2">{result.priorities.map((p) => <Badge key={p}>{p}</Badge>)}</div></Card>}
    </>
  );
}

export function ProfessionalsPage() {
  const [selected, setSelected] = useState<Professional | null>(null);
  const [contact, setContact] = useState<Professional | null>(null);
  const [specialty, setSpecialty] = useState("Todas");
  const [mode, setMode] = useState("Todos");
  const [city, setCity] = useState("");
  const filtered = professionals.filter((p) => (specialty === "Todas" || p.specialty === specialty) && (mode === "Todos" || p.mode === mode) && (!city || p.city.toLowerCase().includes(city.toLowerCase())));
  return (
    <>
      <Header title="Rede de profissionais" subtitle="Lista mockada para simular busca e solicitação de contato." />
      <Card className="grid gap-4 md:grid-cols-4"><Select label="Especialidade" value={specialty} onChange={(e) => setSpecialty(e.target.value)}><option>Todas</option>{[...new Set(professionals.map((p) => p.specialty))].map((s) => <option key={s}>{s}</option>)}</Select><Select label="Online/presencial" value={mode} onChange={(e) => setMode(e.target.value)}><option>Todos</option><option>Online</option><option>Presencial</option><option>Híbrido</option></Select><Input label="Cidade" value={city} onChange={(e) => setCity(e.target.value)} /><Select label="Disponibilidade"><option>Qualquer</option><option>Hoje</option><option>Esta semana</option></Select></Card>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filtered.map((p) => <ProfessionalCard key={p.id} professional={p} onProfile={() => setSelected(p)} onContact={() => setContact(p)} />)}</div>
      {selected && <Modal title={selected.name} onClose={() => setSelected(null)}><p className="leading-relaxed">{selected.bio}</p><div className="mt-4 flex flex-wrap gap-2">{selected.tags.map((t) => <Badge key={t}>{t}</Badge>)}</div></Modal>}
      {contact && <ScheduleModal professional={contact} onClose={() => setContact(null)} />}
    </>
  );
}

function ScheduleModal({ professional, onClose }: { professional: Professional; onClose: () => void }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [saved, setSaved] = useState(false);
  function save() {
    const list = storage.get<object[]>(keys.appointments, []);
    storage.set(keys.appointments, [...list, { professional: professional.name, date, time }]);
    setSaved(true);
    // Futuro: conectar WhatsApp API ou API de vídeo para contato real.
  }
  return <Modal title="Solicitar contato" onClose={onClose}><div className="grid gap-4"><p>Contato simulado com {professional.name}.</p><Input label="Data" type="date" value={date} onChange={(e) => setDate(e.target.value)} /><Input label="Horário" type="time" value={time} onChange={(e) => setTime(e.target.value)} /><Button onClick={save}>Salvar solicitação</Button>{saved && <Badge>Solicitação salva localmente</Badge>}</div></Modal>;
}

export function TeleorientationPage() {
  const [modal, setModal] = useState(false);
  return (
    <>
      <Header title="Teleorientação" subtitle="Conexão simulada entre famílias e profissionais para orientações responsáveis." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{["Consulta inicial", "Orientação familiar", "Revisão de plano", "Apoio escolar"].map((c) => <Card key={c}><Calendar className="text-orange-brand" /><h2 className="mt-3 text-xl font-black text-ink">{c}</h2><p className="mt-2 text-sm">Agendamento mockado para demonstração do fluxo.</p><Button className="mt-4" onClick={() => setModal(true)}>Agendar orientação</Button></Card>)}</div>
      {modal && <ScheduleModal professional={professionals[0]} onClose={() => setModal(false)} />}
    </>
  );
}

export function CarePlanPage() {
  const family = storage.get<FamilyProfile | null>(keys.family, null);
  const assessment = storage.get<AssessmentResult | null>(keys.assessment, null);
  const [done, setDone] = useState<Record<string, boolean>>(storage.get(keys.tasks, {}));
  function toggle(task: string) { const next = { ...done, [task]: !done[task] }; setDone(next); storage.set(keys.tasks, next); }
  return (
    <>
      <Header title="Plano de cuidado" subtitle="Plano personalizado com base no onboarding e na avaliação inicial." />
      {!assessment && <EmptyState title="Complete a avaliação inicial" text="Com ela, o TEA 360 consegue sugerir prioridades e organizar melhor a rotina." action="Ir para avaliação" onClick={() => location.assign("/app/avaliacao")} />}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card><h2 className="text-2xl font-black text-ink">Objetivos da família</h2><p className="mt-3">{family?.goal || "Organizar a jornada de cuidado"}</p><h3 className="mt-5 font-black text-ink">Prioridades atuais</h3><div className="mt-2 flex flex-wrap gap-2">{(assessment?.priorities || family?.needs || ["Comunicação", "Rotina"]).map((p) => <Badge key={p}>{p}</Badge>)}</div></Card>
        <Card><h2 className="text-2xl font-black text-ink">Profissionais sugeridos</h2><ul className="mt-3 grid gap-2">{professionals.slice(0, 4).map((p) => <li key={p.id} className="rounded-2xl bg-orange-warm p-3 font-semibold">{p.name} - {p.specialty}</li>)}</ul></Card>
      </div>
      <Card><h2 className="text-2xl font-black text-ink">Tarefas semanais</h2><div className="mt-4 grid gap-3">{defaultTasks.map((task) => <label key={task} className="flex items-center gap-3 rounded-2xl bg-orange-warm p-4 font-semibold"><input type="checkbox" checked={!!done[task]} onChange={() => toggle(task)} />{task}</label>)}</div><Textarea label="Observações" placeholder="Registre percepções para a próxima conversa com profissionais." className="mt-4" /></Card>
    </>
  );
}

export function ContentsPage() {
  const [active, setActive] = useState("Todos");
  const [item, setItem] = useState<ContentItem | null>(null);
  const categories = ["Todos", ...new Set(contents.map((c) => c.category)), "Família", "Autonomia"];
  const list = active === "Todos" ? contents : contents.filter((c) => c.category === active);
  return (
    <>
      <Header title="Conteúdos" subtitle="Biblioteca clara e acolhedora, sem orientação médica específica." />
      <div className="flex flex-wrap gap-2">{categories.map((c) => <Button key={c} variant={active === c ? "primary" : "secondary"} onClick={() => setActive(c)}>{c}</Button>)}</div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{list.map((c) => <ContentCard key={c.id} item={c} onRead={() => setItem(c)} />)}</div>
      {item && <Modal title={item.title} onClose={() => setItem(null)}><p className="leading-relaxed">{item.body}</p></Modal>}
    </>
  );
}

function EbookEmailModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState<{ name: string; email: string; profile: AccessType }>({ name: "", email: "", profile: "familia" });
  const [saved, setSaved] = useState(false);
  function submit() {
    storage.append(keys.ebookDownloads, { id: uid("ebook"), type: "email", ...form, createdAt: new Date().toISOString() });
    setSaved(true);
  }
  return (
    <Modal title="Enviar e-book por e-mail" onClose={onClose}>
      <div className="grid gap-4">
        <Input label="Nome" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <Input label="E-mail" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <Select label="Perfil" value={form.profile} onChange={(e) => setForm({ ...form, profile: e.target.value as AccessType })}>
          <option value="familia">Família</option>
          <option value="profissional">Profissional</option>
          <option value="empresa">Empresa</option>
        </Select>
        <Button onClick={submit}>Receber e-book</Button>
        {saved && <Badge className="bg-green-100 text-green-800">Solicitação registrada com sucesso.</Badge>}
      </div>
    </Modal>
  );
}

export function EbookPage() {
  const [message, setMessage] = useState("");
  const [emailModal, setEmailModal] = useState(false);
  function download() {
    storage.append(keys.ebookDownloads, { id: uid("ebook"), type: "download", createdAt: new Date().toISOString() });
    setMessage("Download liberado. Em uma versão futura, o arquivo será baixado automaticamente.");
  }
  return (
    <>
      <Header title="E-book TEA 360" subtitle="Cuidar com conhecimento. Conectar para transformar." />
      <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <Card className="bg-ink text-white">
          <BookMockup />
          <h2 className="mt-6 text-3xl font-black">Guia de apoio para jornadas TEA</h2>
          <p className="mt-3 text-slate-100">Material gratuito, claro e acolhedor para famílias, profissionais e empresas parceiras.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={download}><Download size={18} /> Baixar e-book gratuito</Button>
            <Button variant="secondary" onClick={() => setEmailModal(true)}><Mail size={18} /> Enviar para meu e-mail</Button>
          </div>
          {message && <p className="mt-4 rounded-2xl bg-white p-3 font-semibold text-ink">{message}</p>}
        </Card>
        <Card>
          <h2 className="text-2xl font-black text-ink">O que você vai encontrar</h2>
          <div className="mt-5 grid gap-3">
            {ebookTopics.map((topic) => <p key={topic} className="flex items-center gap-3 rounded-2xl bg-orange-warm p-4 font-semibold text-ink"><CheckCircle2 className="text-care" size={20} /> {topic}</p>)}
          </div>
        </Card>
      </div>
      {emailModal && <EbookEmailModal onClose={() => setEmailModal(false)} />}
    </>
  );
}

function BookMockup() {
  return (
    <div className="relative mx-auto aspect-[3/4] w-52 rounded-r-[24px] rounded-l-lg bg-gradient-to-br from-orange-brand to-orange-dark p-5 shadow-soft">
      <div className="absolute left-0 top-0 h-full w-4 rounded-l-lg bg-orange-dark/80" />
      <div className="relative grid h-full content-between rounded-2xl border border-white/30 p-4 text-white">
        <div>
          <p className="text-sm font-bold">TEA 360</p>
          <h3 className="mt-4 text-2xl font-black leading-tight">Cuidar com conhecimento</h3>
        </div>
        <p className="text-sm font-semibold">Guia gratuito</p>
      </div>
    </div>
  );
}

export function ProductsMarketplacePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");
  const [selected, setSelected] = useState<Product | null>(null);
  const [message, setMessage] = useState("");
  const products = getProducts().filter((product) => product.status === "ativo" && product.stock > 0 && (!query || product.name.toLowerCase().includes(query.toLowerCase())) && (category === "Todas" || product.category === category));
  function add(product: Product) {
    addToCart(product.id);
    setMessage(`${product.name} foi adicionado ao carrinho.`);
  }
  return (
    <>
      <Header title="Produtos de apoio para a jornada TEA" subtitle="Encontre materiais, recursos e soluções que podem apoiar a rotina, a comunicação, a autonomia e o cuidado diário." />
      <Card className="bg-sky-50">Os produtos disponíveis na plataforma são recursos de apoio e não substituem avaliação, diagnóstico, terapia ou acompanhamento profissional. Antes de utilizar qualquer recurso em uma rotina terapêutica, converse com um profissional responsável pelo acompanhamento.</Card>
      <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
        <Card className="h-fit grid gap-4"><Input label="Buscar produto" value={query} onChange={(e) => setQuery(e.target.value)} /><Select label="Categoria" value={category} onChange={(e) => setCategory(e.target.value)}><option>Todas</option>{productCategories.map((item) => <option key={item}>{item}</option>)}</Select><Select label="Faixa de preço"><option>Todos</option><option>Até R$ 60</option><option>R$ 60 a R$ 120</option></Select><Select label="Avaliação"><option>Todos</option><option>4 estrelas ou mais</option></Select><Select label="Tipo"><option>Todos</option><option>Físico</option><option>Digital</option></Select><Select label="Ordenar"><option>Mais vendidos</option><option>Novidades</option></Select><Link to="/app/carrinho"><Button className="w-full"><ShoppingBag size={18} /> Ver carrinho</Button></Link></Card>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{products.map((product) => <ProductShopCard key={product.id} product={product} onDetails={() => setSelected(product)} onAdd={() => add(product)} />)}</div>
      </div>
      {message && <Badge className="bg-green-100 text-green-800">{message}</Badge>}
      {selected && <ProductDetailsModal product={selected} onClose={() => setSelected(null)} onAdd={() => add(selected)} />}
    </>
  );
}

function ProductShopCard({ product, onDetails, onAdd }: { product: Product; onDetails: () => void; onAdd: () => void }) {
  const price = product.promotionalPrice || product.price;
  return (
    <Card className="grid gap-4">
      <ProductVisual product={product} />
      <div><Badge>{product.category}</Badge><h3 className="mt-3 text-xl font-black text-ink">{product.name}</h3><p className="mt-2 text-sm text-body">{product.shortDescription}</p></div>
      <div className="flex flex-wrap gap-2">{product.tags.map((tag) => <Badge key={tag} className="bg-sky-100 text-sky-800">{tag}</Badge>)}</div>
      <div><strong className="text-2xl text-orange-dark">{money(price)}</strong>{product.promotionalPrice && <span className="ml-2 text-sm text-body line-through">{money(product.price)}</span>}<p className="text-sm font-semibold text-body">★ {product.rating} • {product.companyName} • Estoque {product.stock}</p></div>
      <div className="flex flex-wrap gap-2"><Button variant="secondary" onClick={onDetails}><Eye size={18} /> Ver detalhes</Button><Button onClick={onAdd}>Adicionar ao carrinho</Button></div>
    </Card>
  );
}

function ProductDetailsModal({ product, onClose, onAdd }: { product: Product; onClose: () => void; onAdd: () => void }) {
  return (
    <Modal title={product.name} onClose={onClose}>
      <div className="grid gap-5 lg:grid-cols-[180px_1fr]">
        <ProductVisual product={product} />
        <div className="grid gap-3"><Badge>{product.category}</Badge><p><strong className="text-ink">Loja:</strong> {product.companyName}</p><p><strong className="text-ink">Preço:</strong> {money(product.promotionalPrice || product.price)}</p><p><strong className="text-ink">Descrição:</strong> {product.description}</p><p><strong className="text-ink">Para que serve:</strong> Produto de apoio para organização, comunicação ou autonomia, conforme uso responsável.</p><p><strong className="text-ink">Como pode apoiar:</strong> Pode ajudar famílias e profissionais a estruturar combinados visuais e recursos complementares.</p><p><strong className="text-ink">O que vem incluso:</strong> Produto cadastrado pela loja parceira, conforme descrição comercial.</p><p className="rounded-2xl bg-orange-warm p-3 text-sm font-semibold">Este produto é um recurso de apoio. Em caso de dúvidas sobre uso adequado, consulte um profissional.</p><Button onClick={onAdd}>Adicionar ao carrinho</Button></div>
      </div>
    </Modal>
  );
}

export function CartPage() {
  const [cart, setCart] = useState<CartItem[]>(getCart());
  const products = getProducts();
  const enriched = cart.map((item) => ({ item, product: products.find((product) => product.id === item.productId) })).filter((entry): entry is { item: CartItem; product: Product } => !!entry.product);
  const total = enriched.reduce((sum, entry) => sum + (entry.product.promotionalPrice || entry.product.price) * entry.item.quantity, 0);
  function change(productId: string, quantity: number) { updateCartQuantity(productId, quantity); setCart(getCart()); }
  function remove(productId: string) { removeFromCart(productId); setCart(getCart()); }
  return (
    <>
      <Header title="Carrinho de compras" subtitle="Revise os produtos antes de criar o pedido demonstrativo." />
      <Card className="grid gap-4">{enriched.length ? enriched.map(({ item, product }) => <div key={product.id} className="grid gap-3 rounded-2xl bg-orange-warm p-4 md:grid-cols-[1fr_120px_120px_120px_auto] md:items-center"><strong className="text-ink">{product.name}</strong><span>{money(product.promotionalPrice || product.price)}</span><Input label="Qtd." type="number" min={1} value={item.quantity} onChange={(e) => change(product.id, Number(e.target.value))} /><strong>{money((product.promotionalPrice || product.price) * item.quantity)}</strong><Button variant="ghost" onClick={() => remove(product.id)}><Trash2 size={18} /> Remover</Button></div>) : <EmptyState title="Carrinho vazio" text="Escolha produtos de apoio para montar um pedido demonstrativo." />}</Card>
      <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="font-semibold text-body">Total mockado</p><strong className="text-3xl text-ink">{money(total)}</strong></div><div className="flex flex-wrap gap-2"><Link to="/app/produtos"><Button variant="secondary">Continuar comprando</Button></Link><Link to="/app/checkout"><Button disabled={!enriched.length}>Finalizar pedido</Button></Link></div></Card>
    </>
  );
}

export function CheckoutPage() {
  const navigate = useNavigate();
  const [address, setAddress] = useState({ name: "", cpf: "", cep: "", street: "", number: "", complement: "", neighborhood: "", city: "", state: "", phone: "" });
  const [paymentMethod, setPaymentMethod] = useState<"Pix" | "Cartão de crédito" | "Boleto">("Pix");
  const [error, setError] = useState("");
  const update = (key: keyof typeof address, value: string) => setAddress({ ...address, [key]: value });
  function submit() {
    if (!address.name || !address.cep || !address.street || !address.number || !address.city || !address.state || !address.phone || !paymentMethod) { setError("Preencha nome, CEP, rua, número, cidade, estado, telefone e forma de pagamento."); return; }
    createOrder(address, paymentMethod, address.name);
    navigate("/app/pedidos?created=1");
  }
  return (
    <>
      <Header title="Checkout demonstrativo" subtitle="Nenhuma cobrança real será realizada." />
      <Card className="bg-sky-50">Este é um ambiente demonstrativo. Nenhuma cobrança real será realizada. Não há frete real ou integração com transportadora.</Card>
      <Card className="grid gap-4"><div className="grid gap-4 md:grid-cols-3">{Object.entries({ name: "Nome do responsável", cpf: "CPF opcional", cep: "CEP", street: "Rua", number: "Número", complement: "Complemento", neighborhood: "Bairro", city: "Cidade", state: "Estado", phone: "Telefone" }).map(([key, label]) => <Input key={key} label={label} value={address[key as keyof typeof address]} onChange={(e) => update(key as keyof typeof address, e.target.value)} />)}</div><Select label="Forma de pagamento mockada" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value as typeof paymentMethod)}><option>Pix</option><option>Cartão de crédito</option><option>Boleto</option></Select>{error && <Badge className="bg-red-50 text-red-700">{error}</Badge>}<Button onClick={submit}><CreditCard size={18} /> Confirmar pedido demonstrativo</Button></Card>
    </>
  );
}

export function FamilyOrdersPage() {
  const orders = getFamilyOrders();
  return (
    <>
      <Header title="Meus pedidos" subtitle="Acompanhe os pedidos demonstrativos feitos na loja TEA 360." />
      <div className="grid gap-4">{orders.map((order) => <Card key={order.id}><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl font-black text-ink">{order.id}</h2><p className="text-sm font-semibold text-body">{new Date(order.createdAt).toLocaleDateString("pt-BR")} • {order.companyName}</p></div><Badge>{order.status}</Badge></div><p className="mt-3">{order.items.map((item) => `${item.quantity}x ${item.productName}`).join(", ")}</p><p className="mt-2 font-semibold">Total: {money(order.total)}</p><p className="mt-1 text-sm text-body">Endereço: {order.shippingAddress.street}, {order.shippingAddress.number} - {order.shippingAddress.city}/{order.shippingAddress.state}</p></Card>)}</div>
    </>
  );
}

export function ProgressPage() {
  const [records, setRecords] = useState<WeeklyRecord[]>(storage.get(keys.weekly, []));
  const [text, setText] = useState("");
  const [note, setNote] = useState(3);
  function save() { const next = [{ id: uid("week"), date: todayPt(), note, text }, ...records]; setRecords(next); storage.set(keys.weekly, next); setText(""); }
  const chart = records.length ? records.slice().reverse() : [{ date: "Semana 1", note: 3 }, { date: "Semana 2", note: 4 }, { date: "Semana 3", note: 3 }];
  return (
    <>
      <Header title="Progresso" subtitle="Acompanhamento simples para apoiar conversas e observações semanais." />
      <Card className="h-80"><ResponsiveContainer width="100%" height="100%"><LineChart data={chart}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="date" /><YAxis domain={[1, 5]} /><Tooltip /><Line type="monotone" dataKey="note" stroke="#F97316" strokeWidth={3} /></LineChart></ResponsiveContainer></Card>
      <Card><h2 className="text-2xl font-black text-ink">Áreas da jornada</h2><div className="mt-5 grid gap-4">{["Comunicação", "Social", "Autonomia", "Rotina", "Sensorial"].map((a, i) => <ProgressBar key={a} label={a} value={[70, 55, 48, 62, 44][i]} />)}</div></Card>
      <Card className="grid gap-4"><Textarea label="Registro semanal" value={text} onChange={(e) => setText(e.target.value)} /><Input label="Nota de 1 a 5" type="number" min={1} max={5} value={note} onChange={(e) => setNote(Number(e.target.value))} /><Button onClick={save}>Salvar registro</Button></Card>
      <div className="grid gap-3">{records.map((r) => <Card key={r.id} className="p-4"><strong className="text-ink">{r.date} - nota {r.note}</strong><p className="mt-1">{r.text}</p></Card>)}</div>
    </>
  );
}

export function CommunityPage() {
  const [items, setItems] = useState<CommunityPost[]>(storage.get(keys.posts, seedPosts));
  const [text, setText] = useState("");
  const [group, setGroup] = useState(groups[0]);
  const [contactPost, setContactPost] = useState<CommunityPost | null>(null);
  function post() { if (!text) return; const next = [{ id: uid("post"), author: sessionName(), group, text, date: "Agora" }, ...items]; setItems(next); storage.set(keys.posts, next); setText(""); }
  return (
    <>
      <Header title="Comunidade" subtitle="Espaço de acolhimento e troca entre famílias." />
      <Card className="bg-sky-50">Este espaço é de acolhimento e troca. Informações compartilhadas aqui não substituem orientação profissional.</Card>
      <Card className="bg-ink text-white"><MessageCircle className="text-orange-brand" /><h2 className="mt-3 text-2xl font-black">Famílias conectam famílias</h2><p className="mt-2 text-slate-100">Um espaço seguro para trocar experiências, compartilhar desafios e encontrar apoio com quem entende a jornada.</p><p className="mt-3 rounded-2xl bg-white p-3 text-sm font-semibold text-ink">Para proteger as famílias, os contatos são mediados pela plataforma. Não compartilhe dados sensíveis publicamente.</p></Card>
      <div className="grid gap-3 md:grid-cols-5">{groups.map((g) => <Card key={g} className="p-4"><MessageCircle className="text-orange-brand" /><strong className="mt-3 block text-ink">{g}</strong></Card>)}</div>
      <Card className="grid gap-4"><Select label="Grupo" value={group} onChange={(e) => setGroup(e.target.value)}>{groups.map((g) => <option key={g}>{g}</option>)}</Select><Textarea label="Criar post" value={text} onChange={(e) => setText(e.target.value)} /><Button onClick={post}><Plus size={18} /> Publicar</Button></Card>
      <div className="grid gap-3">{items.map((p) => <Card key={p.id}><Badge>{p.group}</Badge><h3 className="mt-3 font-black text-ink">{p.author}</h3><p className="mt-2">{p.text}</p><p className="mt-3 text-sm font-semibold">{p.date}</p><Button variant="secondary" className="mt-4" onClick={() => setContactPost(p)}>Entrar em contato</Button></Card>)}</div>
      {contactPost && <FamilyContactModal post={contactPost} onClose={() => setContactPost(null)} />}
    </>
  );
}

function FamilyContactModal({ post, onClose }: { post: CommunityPost; onClose: () => void }) {
  const [message, setMessage] = useState("");
  const [reason, setReason] = useState("Trocar experiências");
  const [saved, setSaved] = useState(false);
  function submit() {
    const request: FamilyContactRequest = { id: uid("contact"), postId: post.id, reason, message, createdAt: new Date().toISOString() };
    storage.append(keys.familyContactRequests, request);
    setSaved(true);
  }
  return (
    <Modal title="Troca de experiências entre famílias" onClose={onClose}>
      <div className="grid gap-4">
        <p className="rounded-2xl bg-orange-warm p-3 text-sm font-semibold text-body">Para proteger as famílias, os contatos são mediados pela plataforma. Não compartilhe dados sensíveis publicamente.</p>
        <Select label="Motivo do contato" value={reason} onChange={(e) => setReason(e.target.value)}>
          <option>Trocar experiências</option>
          <option>Dúvidas sobre rotina</option>
          <option>Escola e inclusão</option>
          <option>Apoio emocional</option>
          <option>Direitos e benefícios</option>
        </Select>
        <Textarea label="Sua mensagem" value={message} onChange={(e) => setMessage(e.target.value)} />
        <Button onClick={submit}><Send size={18} /> Enviar solicitação de contato</Button>
        {saved && <Badge className="bg-green-100 text-green-800">Solicitação enviada. A família poderá responder dentro da plataforma.</Badge>}
      </div>
    </Modal>
  );
}

export function DigitalIdPage() {
  const today = new Date().toISOString().slice(0, 10);
  const emptyAddress: Address = { cep: "", street: "", number: "", complement: "", neighborhood: "", city: "", state: "" };
  const [tab, setTab] = useState("Carteira");
  const [card, setCard] = useState<AutismIdCard>(getAutismIdCard() || { id: "card-demo", cardNumber: generateCardNumber(), photoVariant: "orange", fullName: "", socialName: "", cpf: "", birthDate: "", legalGuardianName: "", relationship: "Mãe", emergencyPhone1: "", emergencyPhone2: "", medicalContactName: "", medicalContactPhone: "", bloodType: "Não informado", allergies: "", continuousMedication: "", crisisInfo: [], crisisObservations: "", address: emptyAddress, issueDate: today, issuingOrganization: "TEA 360", guardianSignatureName: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  const [profile, setProfile] = useState<DigitalAutismProfile>(getDigitalAutismProfile() || { cardNumber: card.cardNumber, preferredCommunication: [], understoodLanguages: [], presentationVideoUrl: "", properApproach: "", supportNeeds: [], extraEmergencyContacts: [], authorizedDocuments: [{ id: "laudo", name: "Laudo médico", authorized: false }, { id: "relatorio", name: "Relatório terapêutico", authorized: false }, { id: "documento", name: "Documento de identificação", authorized: false }, { id: "plano", name: "Plano de apoio", authorized: false }], guardianLocationEnabled: false, guardianManualLocation: "", therapyTeamContacts: [], emergencyPlan: "", individualizedNotes: "", updatedAt: new Date().toISOString() });
  const [message, setMessage] = useState("");
  const [shipping, setShipping] = useState({ cep: "", street: "", number: "", complement: "", neighborhood: "", city: "", state: "", responsibleName: "", phone: "" });
  const updateCard = (patch: Partial<AutismIdCard>) => setCard({ ...card, ...patch, updatedAt: new Date().toISOString() });
  const updateAddress = (key: keyof Address, value: string) => updateCard({ address: { ...card.address, [key]: value } });
  const toggleList = (list: string[], item: string) => list.includes(item) ? list.filter((value) => value !== item) : [...list, item];
  function saveCard() {
    if (!card.fullName || !card.cpf || !card.birthDate) { setMessage("Preencha nome completo, CPF e data de nascimento."); return; }
    if (!card.emergencyPhone1 || !card.emergencyPhone2) { setMessage("Informe pelo menos dois contatos de emergência."); return; }
    saveAutismIdCard(card);
    setMessage("Carteira salva com sucesso.");
  }
  function saveProfile() {
    saveDigitalAutismProfile({ ...profile, cardNumber: card.cardNumber, updatedAt: new Date().toISOString() });
    setMessage("Ficha digital atualizada com sucesso.");
  }
  function requestShipping() {
    if (!shipping.responsibleName || !shipping.phone || !shipping.cep || !shipping.street || !shipping.number || !shipping.city || !shipping.state) {
      setMessage("Preencha responsável, telefone, CEP, rua, número, cidade e estado.");
      return;
    }
    const request: ShippingRequest = { id: uid("shipping"), responsibleName: shipping.responsibleName, phone: shipping.phone, address: { cep: shipping.cep, street: shipping.street, number: shipping.number, complement: shipping.complement, neighborhood: shipping.neighborhood, city: shipping.city, state: shipping.state }, status: "Em análise", createdAt: new Date().toISOString() };
    addShippingRequest(request);
    setMessage("Solicitação registrada. O envio gratuito será analisado pela equipe TEA 360.");
  }
  return (
    <>
      <Header title="Carteira de Identificação TEA 360" subtitle="Organize informações importantes para identificação, segurança, acolhimento e apoio em situações do dia a dia." />
      <Card className="bg-sky-50">Esta área contém dados sensíveis. Preencha somente informações autorizadas pelo responsável legal. Os dados ficam salvos localmente nesta versão demonstrativa.</Card>
      <div className="flex flex-wrap gap-2">{["Carteira", "Dados da Pessoa", "Emergência e Saúde", "Ficha Digital", "Envio Gratuito"].map((item) => <Button key={item} variant={tab === item ? "primary" : "secondary"} onClick={() => setTab(item)}>{item}</Button>)}</div>
      {message && <Badge className={message.includes("sucesso") || message.includes("registrada") ? "bg-green-100 text-green-800" : "bg-red-50 text-red-700"}>{message}</Badge>}
      {tab === "Carteira" && <div className="grid gap-5 xl:grid-cols-2"><AutismIdCardFront card={card} /><AutismIdCardBack card={card} /><Link to={`/public/carteira/${card.cardNumber}`}><Button variant="secondary"><Eye size={18} /> Visualizar ficha pública</Button></Link></div>}
      {tab === "Dados da Pessoa" && <Card className="grid gap-4"><div className="grid gap-4 md:grid-cols-3"><Input label="Nome completo" value={card.fullName} onChange={(e) => updateCard({ fullName: e.target.value })} /><Input label="Nome social" value={card.socialName || ""} onChange={(e) => updateCard({ socialName: e.target.value })} /><Input label="CPF" value={card.cpf} onChange={(e) => updateCard({ cpf: e.target.value })} /><Input label="Data de nascimento" type="date" value={card.birthDate} onChange={(e) => updateCard({ birthDate: e.target.value })} /><Select label="Foto/avatar" value={card.photoVariant} onChange={(e) => updateCard({ photoVariant: e.target.value as AutismIdCard["photoVariant"] })}><option value="orange">Laranja</option><option value="blue">Azul</option><option value="green">Verde</option><option value="purple">Roxo</option></Select></div><Button onClick={saveCard}>Salvar carteira</Button></Card>}
      {tab === "Emergência e Saúde" && <Card className="grid gap-4"><div className="grid gap-4 md:grid-cols-3"><Input label="Responsável legal" value={card.legalGuardianName} onChange={(e) => updateCard({ legalGuardianName: e.target.value })} /><Select label="Grau de parentesco" value={card.relationship} onChange={(e) => updateCard({ relationship: e.target.value })}>{["Mãe", "Pai", "Avó/Avô", "Tia/Tio", "Irmã/Irmão", "Tutor legal", "Outro"].map((item) => <option key={item}>{item}</option>)}</Select><Input label="Telefone de emergência 1" value={card.emergencyPhone1} onChange={(e) => updateCard({ emergencyPhone1: e.target.value })} /><Input label="Telefone de emergência 2" value={card.emergencyPhone2} onChange={(e) => updateCard({ emergencyPhone2: e.target.value })} /><Input label="Nome do médico/profissional" value={card.medicalContactName || ""} onChange={(e) => updateCard({ medicalContactName: e.target.value })} /><Input label="Telefone do contato médico" value={card.medicalContactPhone || ""} onChange={(e) => updateCard({ medicalContactPhone: e.target.value })} /><Select label="Tipo sanguíneo e fator Rh" value={card.bloodType} onChange={(e) => updateCard({ bloodType: e.target.value })}>{["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-", "Não informado"].map((item) => <option key={item}>{item}</option>)}</Select><Input label="Data de emissão" type="date" value={card.issueDate} onChange={(e) => updateCard({ issueDate: e.target.value })} /><Input label="Assinatura do responsável" value={card.guardianSignatureName} onChange={(e) => updateCard({ guardianSignatureName: e.target.value })} /></div><Textarea label="Alergias importantes" placeholder="Ex.: medicamentos, alimentos, látex, picadas, outros." value={card.allergies} onChange={(e) => updateCard({ allergies: e.target.value })} /><Textarea label="Uso contínuo de medicamentos" placeholder="Informe medicamentos de uso contínuo, se houver." value={card.continuousMedication} onChange={(e) => updateCard({ continuousMedication: e.target.value })} /><div className="grid gap-2 md:grid-cols-2">{["Sensibilidade a sons", "Sensibilidade à luz", "Sensibilidade ao toque", "Dificuldade de comunicação oral", "Usa comunicação alternativa", "Risco de fuga/elopement", "Necessidade de acompanhante", "Pode se desorganizar em ambientes cheios", "Evitar contato físico sem autorização", "Precisa de ambiente calmo", "Outra informação"].map((item) => <label key={item} className="rounded-2xl bg-orange-warm p-3"><input className="mr-2" type="checkbox" checked={card.crisisInfo.includes(item)} onChange={() => updateCard({ crisisInfo: toggleList(card.crisisInfo, item) })} />{item}</label>)}</div><Textarea label="Observações em caso de crise" value={card.crisisObservations} onChange={(e) => updateCard({ crisisObservations: e.target.value })} /><div className="grid gap-4 md:grid-cols-3">{(["cep", "street", "number", "complement", "neighborhood", "city", "state"] as const).map((key) => <Input key={key} label={{ cep: "CEP", street: "Rua", number: "Número", complement: "Complemento", neighborhood: "Bairro", city: "Cidade", state: "Estado" }[key]} value={card.address[key] || ""} onChange={(e) => updateAddress(key, e.target.value)} />)}</div><Button onClick={saveCard}>Salvar carteira</Button></Card>}
      {tab === "Ficha Digital" && <Card className="grid gap-4"><div className="grid gap-3 md:grid-cols-2">{["Oral", "Libras", "PECS", "CAA", "Gestos", "Escrita", "Imagens", "Comunicação por aplicativo", "Outra"].map((item) => <label key={item} className="rounded-2xl bg-orange-warm p-3"><input className="mr-2" type="checkbox" checked={profile.preferredCommunication.includes(item)} onChange={() => setProfile({ ...profile, preferredCommunication: toggleList(profile.preferredCommunication, item) })} />{item}</label>)}</div><div className="grid gap-3 md:grid-cols-3">{["Português", "Inglês", "Espanhol", "Libras", "Outro"].map((item) => <label key={item} className="rounded-2xl bg-sky-50 p-3"><input className="mr-2" type="checkbox" checked={profile.understoodLanguages.includes(item)} onChange={() => setProfile({ ...profile, understoodLanguages: toggleList(profile.understoodLanguages, item) })} />{item}</label>)}</div><Input label="Link do vídeo de apresentação" value={profile.presentationVideoUrl || ""} onChange={(e) => setProfile({ ...profile, presentationVideoUrl: e.target.value })} /><div className="rounded-2xl bg-orange-warm p-6 text-center font-bold text-ink">Vídeo de apresentação<br /><span className="text-sm font-semibold text-body">Em uma versão futura, será possível anexar ou gravar um vídeo de apresentação.</span></div><Textarea label="Formas adequadas de abordagem" placeholder="Ex.: falar com calma, evitar toque inesperado, explicar o que vai acontecer, reduzir estímulos sonoros, chamar pelo nome." value={profile.properApproach} onChange={(e) => setProfile({ ...profile, properApproach: e.target.value })} /><div className="grid gap-3 md:grid-cols-2">{["Apoio na comunicação", "Apoio para locomoção", "Apoio em ambientes cheios", "Apoio em mudanças de rotina", "Apoio em crises sensoriais", "Apoio para alimentação", "Apoio para higiene", "Apoio escolar", "Apoio emocional", "Outro"].map((item) => <label key={item} className="rounded-2xl bg-orange-warm p-3"><input className="mr-2" type="checkbox" checked={profile.supportNeeds.includes(item)} onChange={() => setProfile({ ...profile, supportNeeds: toggleList(profile.supportNeeds, item) })} />{item}</label>)}</div><div className="grid gap-2">{profile.authorizedDocuments.map((doc) => <label key={doc.id} className="rounded-2xl bg-sky-50 p-3"><input className="mr-2" type="checkbox" checked={doc.authorized} onChange={() => setProfile({ ...profile, authorizedDocuments: profile.authorizedDocuments.map((item) => item.id === doc.id ? { ...item, authorized: !item.authorized } : item) })} />{doc.name} autorizado para visualização na ficha digital</label>)}</div><p className="rounded-2xl bg-orange-warm p-3 text-sm font-semibold">Documentos só devem ser compartilhados com autorização do responsável legal.</p><label className="rounded-2xl bg-sky-50 p-3"><input className="mr-2" type="checkbox" checked={profile.guardianLocationEnabled} onChange={(e) => setProfile({ ...profile, guardianLocationEnabled: e.target.checked })} />Permitir informar localização do responsável em situações de emergência</label>{profile.guardianLocationEnabled && <Input label="Localização informada manualmente" value={profile.guardianManualLocation || ""} onChange={(e) => setProfile({ ...profile, guardianManualLocation: e.target.value })} />}<Textarea label="Plano de emergência" value={profile.emergencyPlan} onChange={(e) => setProfile({ ...profile, emergencyPlan: e.target.value })} /><Textarea label="Observações individualizadas" value={profile.individualizedNotes} onChange={(e) => setProfile({ ...profile, individualizedNotes: e.target.value })} /><Card className="bg-ink text-white"><h3 className="text-xl font-black">Atualização sem reemitir a carteira</h3><p className="mt-2 text-slate-100">As informações digitais podem ser atualizadas na plataforma, mantendo o mesmo QR Code da carteira física.</p></Card><Button onClick={saveProfile}>Salvar ficha digital</Button></Card>}
      {tab === "Envio Gratuito" && <Card className="grid gap-4"><h2 className="text-2xl font-black text-ink">Receba seu cordão de identificação gratuitamente</h2><p>Informe o endereço de entrega para receber o material de identificação TEA 360 sem custo, conforme disponibilidade.</p><p className="rounded-2xl bg-orange-warm p-3 text-sm font-semibold">A disponibilidade pode variar conforme região, estoque e participação de empresas parceiras.</p><div className="grid gap-4 md:grid-cols-3">{Object.entries({ cep: "CEP", street: "Rua", number: "Número", complement: "Complemento", neighborhood: "Bairro", city: "Cidade", state: "Estado", responsibleName: "Nome do responsável", phone: "Telefone de contato" }).map(([key, label]) => <Input key={key} label={label} value={shipping[key as keyof typeof shipping]} onChange={(e) => setShipping({ ...shipping, [key]: e.target.value })} />)}</div><Button onClick={requestShipping}>Solicitar envio gratuito</Button></Card>}
    </>
  );
}

function MockQRCode({ cardNumber }: { cardNumber: string }) {
  return <Link to={`/public/carteira/${cardNumber}`} className="grid place-items-center gap-2 rounded-2xl bg-white p-3 text-center text-xs font-bold text-ink shadow-inner"><div className="grid h-28 w-28 grid-cols-7 gap-1">{Array.from({ length: 49 }).map((_, i) => <span key={i} className={(i % 2 === 0 || i % 5 === 0 || i % 11 === 0) ? "rounded bg-ink" : "rounded bg-orange-soft"} />)}</div>Ficha digital TEA 360</Link>;
}

function Avatar({ variant }: { variant: AutismIdCard["photoVariant"] }) {
  const colors = { orange: "bg-orange-brand", blue: "bg-blue-600", green: "bg-green-600", purple: "bg-violet-600" };
  return <div className={`grid h-24 w-24 place-items-center rounded-3xl ${colors[variant]} text-3xl font-black text-white`}>TEA</div>;
}

function AutismIdCardFront({ card }: { card: AutismIdCard }) {
  return <Card className="bg-gradient-to-br from-white to-orange-warm"><div className="flex justify-between gap-4"><div><Badge>Pessoa com Transtorno do Espectro Autista (TEA)</Badge><h2 className="mt-3 text-2xl font-black text-ink">Carteira TEA 360</h2><p className="text-sm font-semibold text-body">Órgão emissor: TEA 360</p></div><MockQRCode cardNumber={card.cardNumber} /></div><div className="mt-5 flex flex-wrap gap-5"><Avatar variant={card.photoVariant} /><div className="grid gap-2"><p><strong>Nome:</strong> {card.fullName || "Nome completo"}</p><p><strong>Nome social:</strong> {card.socialName || "Não informado"}</p><p><strong>Número:</strong> {card.cardNumber}</p><p><strong>CPF:</strong> {card.cpf || "Não informado"}</p><p><strong>Nascimento:</strong> {card.birthDate || "Não informado"}</p></div></div></Card>;
}

function AutismIdCardBack({ card }: { card: AutismIdCard }) {
  return <Card><h2 className="text-2xl font-black text-ink">Verso da carteira</h2><div className="mt-4 grid gap-2 text-sm"><p><strong>Responsável:</strong> {card.legalGuardianName || "Não informado"} ({card.relationship})</p><p><strong>Emergência 1:</strong> {card.emergencyPhone1 || "Não informado"}</p><p><strong>Emergência 2:</strong> {card.emergencyPhone2 || "Não informado"}</p><p><strong>Contato médico:</strong> {card.medicalContactName || "Não informado"} {card.medicalContactPhone}</p><p><strong>Tipo sanguíneo:</strong> {card.bloodType}</p><p><strong>Alergias:</strong> {card.allergies || "Não informado"}</p><p><strong>Medicamentos:</strong> {card.continuousMedication || "Não informado"}</p><p><strong>Crise:</strong> {card.crisisInfo.join(", ") || "Não informado"}</p><p><strong>Endereço:</strong> {card.address.street}, {card.address.number} - {card.address.city}/{card.address.state}</p><p><strong>Emissão:</strong> {card.issueDate}</p><p><strong>Órgão emissor:</strong> {card.issuingOrganization}</p><p className="mt-3 font-semibold">Assinatura do responsável: __________________</p></div></Card>;
}

export function PublicDigitalCardPage() {
  const card = getAutismIdCard();
  const profile = getDigitalAutismProfile();
  if (!card) {
    return <div className="min-h-screen bg-orange-warm p-6"><div className="mx-auto max-w-3xl"><EmptyState title="Ficha digital não encontrada nesta versão demonstrativa." text="Preencha a carteira dentro da plataforma para visualizar os dados públicos mockados." /></div></div>;
  }
  return (
    <div className="min-h-screen bg-orange-warm p-4 sm:p-8">
      <div className="mx-auto grid max-w-5xl gap-5">
        <Card className="bg-ink text-white"><h1 className="text-3xl font-black">TEA <span className="text-orange-brand">360</span></h1><p className="mt-2 text-slate-100">Ficha digital em modo leitura</p></Card>
        <Card className="bg-sky-50">Esta é uma visualização demonstrativa. Em produção, o acesso deve possuir regras de segurança, consentimento e auditoria. Esta carteira pode conter dados pessoais sensíveis.</Card>
        <div className="grid gap-5 lg:grid-cols-[220px_1fr]"><Card><Avatar variant={card.photoVariant} /><Badge className="mt-4">Pessoa com Transtorno do Espectro Autista (TEA)</Badge></Card><Card><h2 className="text-2xl font-black text-ink">{card.fullName}</h2><p className="mt-2">Nome social: {card.socialName || "Não informado"}</p><p>Número da carteira: {card.cardNumber}</p><p>Nascimento: {card.birthDate}</p><p>Emergência: {card.emergencyPhone1} / {card.emergencyPhone2}</p></Card></div>
        <Card><h2 className="text-2xl font-black text-ink">Formas adequadas de abordagem</h2><p className="mt-2">{profile?.properApproach || card.crisisObservations || "Fale com calma, explique o que vai acontecer e busque contato com o responsável."}</p></Card>
        <Card><h2 className="text-2xl font-black text-ink">Necessidades de apoio</h2><div className="mt-3 flex flex-wrap gap-2">{(profile?.supportNeeds.length ? profile.supportNeeds : card.crisisInfo).map((item) => <Badge key={item}>{item}</Badge>)}</div></Card>
        <Card><h2 className="text-2xl font-black text-ink">Plano de emergência</h2><p className="mt-2">{profile?.emergencyPlan || "Contatar responsáveis e buscar ambiente calmo."}</p></Card>
        <Card><h2 className="text-2xl font-black text-ink">Documentos autorizados</h2><div className="mt-3 flex flex-wrap gap-2">{profile?.authorizedDocuments.filter((doc) => doc.authorized).map((doc) => <Badge key={doc.id}>{doc.name}</Badge>) || <Badge>Nenhum documento autorizado</Badge>}</div></Card>
        <Card><h2 className="text-2xl font-black text-ink">Observações individualizadas</h2><p className="mt-2">{profile?.individualizedNotes || "Sem observações adicionais."}</p></Card>
      </div>
    </div>
  );
}

export function ProfessionalDashboard() {
  return (
    <div className="min-h-screen bg-orange-warm p-4 sm:p-8">
      <div className="mx-auto grid max-w-7xl gap-6">
        <Header title="Dashboard profissional" subtitle="Painel mockado para parceiros TEA 360." />
        <div className="grid gap-4 md:grid-cols-3"><StatCard title="Famílias vinculadas" value="18" icon={Users} /><StatCard title="Orientações" value="7" icon={Calendar} /><StatCard title="Solicitações" value="12" icon={FileText} /></div>
        <Card><h2 className="text-2xl font-black text-ink">Perfil profissional</h2><p className="mt-2">Complete especialidades, disponibilidade e formas de atendimento para melhorar os encaminhamentos.</p><Button className="mt-4">Completar perfil profissional</Button></Card>
        <div className="grid gap-4 lg:grid-cols-2"><Card><h3 className="font-black text-ink">Famílias vinculadas</h3>{["Família Lima", "Família Santos", "Família Pereira"].map((x) => <p key={x} className="mt-3 rounded-2xl bg-orange-warm p-3">{x}</p>)}</Card><Card><h3 className="font-black text-ink">Próximas orientações</h3>{["Hoje 16:00", "Amanhã 09:30", "Sexta 14:00"].map((x) => <p key={x} className="mt-3 rounded-2xl bg-orange-warm p-3">{x}</p>)}</Card></div>
      </div>
    </div>
  );
}

function money(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

const companyId = "empresa-demo";
const companyNav = [
  ["/empresa/dashboard", LayoutDashboard, "Dashboard"],
  ["/empresa/produtos", Package, "Produtos"],
  ["/empresa/produtos/novo", PlusCircle, "Cadastrar Produto"],
  ["/empresa/estoque", Boxes, "Estoque"],
  ["/empresa/pedidos", ShoppingBag, "Pedidos"],
  ["/empresa/vendas", BarChart3, "Vendas"],
  ["/empresa/perfil", Building2, "Perfil da Empresa"],
] as const;

export function CompanyLayout() {
  return (
    <div className="min-h-screen bg-orange-warm lg:flex">
      <aside className="hidden w-72 shrink-0 border-r border-orange-soft bg-white p-5 lg:block">
        <h2 className="text-xl font-black text-ink">TEA <span className="text-orange-brand">360</span></h2>
        <p className="mt-1 text-sm font-semibold text-body">Empresa parceira</p>
        <nav className="mt-8 grid gap-2">
          {companyNav.map(([to, Icon, label]) => <NavLink key={to} to={to} className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 font-semibold ${isActive ? "bg-orange-brand text-white" : "text-body hover:bg-orange-warm"}`}><Icon size={20} />{label}</NavLink>)}
        </nav>
      </aside>
      <main className="w-full">
        <div className="mx-auto grid max-w-7xl gap-6 p-4 sm:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

function companyProducts() {
  return getProducts().filter((product) => product.companyId === companyId);
}

export function CompanyDashboard() {
  const products = companyProducts();
  const orders = getCompanyOrders(companyId);
  const lowStock = products.filter((product) => product.stock < 5);
  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  const topProducts = [...products].sort((a, b) => b.sales - a.sales).slice(0, 4);
  return (
    <>
      <Header title="Painel da Empresa Parceira" subtitle="Gerencie seus produtos, acompanhe vendas e ajude famílias a encontrarem soluções adequadas para a jornada TEA." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
        {[["Produtos cadastrados", String(products.length)], ["Pedidos recebidos", String(orders.length)], ["Vendas do mês", money(8420)], ["Receita estimada", money(revenue || 24750)], ["Baixo estoque", `${lowStock.length} produtos`], ["Avaliação média", "4.8"]].map(([title, value]) => <Card key={title} className="p-4"><p className="text-sm font-semibold text-body">{title}</p><strong className="mt-2 block text-2xl text-ink">{value}</strong></Card>)}
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.3fr_.7fr]">
        <Card><h2 className="text-2xl font-black text-ink">Últimos pedidos</h2><OrdersTable orders={orders.slice(0, 5)} compact /></Card>
        <Card><h2 className="text-2xl font-black text-ink">Ações rápidas</h2><div className="mt-4 grid gap-3"><Link to="/empresa/produtos/novo"><Button className="w-full">Cadastrar novo produto</Button></Link><Link to="/empresa/pedidos"><Button variant="secondary" className="w-full">Ver pedidos</Button></Link><Link to="/empresa/estoque"><Button variant="secondary" className="w-full">Atualizar estoque</Button></Link><Link to="/empresa/perfil"><Button variant="secondary" className="w-full">Editar perfil da empresa</Button></Link></div></Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card><h2 className="text-2xl font-black text-ink">Produtos mais vendidos</h2><div className="mt-4 grid gap-3">{topProducts.map((product) => <p key={product.id} className="rounded-2xl bg-orange-warm p-3 font-semibold text-ink">{product.name} • {product.sales} vendas • Estoque {product.stock} • {money(product.sales * (product.promotionalPrice || product.price))}</p>)}</div></Card>
        <Card><h2 className="text-2xl font-black text-ink">Alertas de estoque</h2><div className="mt-4 grid gap-3">{lowStock.length ? lowStock.map((product) => <p key={product.id} className="rounded-2xl bg-red-50 p-3 font-semibold text-red-700">{product.name}: {product.stock} unidades</p>) : <p className="text-body">Nenhum produto com baixo estoque.</p>}<Link to="/empresa/estoque"><Button variant="secondary">Ver estoque</Button></Link></div></Card>
      </div>
    </>
  );
}

function OrdersTable({ orders, compact = false }: { orders: ReturnType<typeof getCompanyOrders>; compact?: boolean }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[760px] text-left">
        <thead><tr className="text-sm text-body"><th className="p-3">Pedido</th><th className="p-3">Cliente</th><th className="p-3">Produto</th><th className="p-3">Data</th><th className="p-3">Valor</th><th className="p-3">Status</th>{!compact && <th className="p-3">Ação</th>}</tr></thead>
        <tbody>{orders.map((order) => <tr key={order.id} className="border-t border-orange-soft"><td className="p-3 font-semibold text-ink">{order.id}</td><td className="p-3">{order.familyName}</td><td className="p-3">{order.items.map((item) => item.productName).join(", ")}</td><td className="p-3">{new Date(order.createdAt).toLocaleDateString("pt-BR")}</td><td className="p-3">{money(order.total)}</td><td className="p-3"><Badge>{order.status}</Badge></td>{!compact && <td className="p-3"><StatusSelect orderId={order.id} current={order.status} /></td>}</tr>)}</tbody>
      </table>
    </div>
  );
}

function StatusSelect({ orderId, current }: { orderId: string; current: OrderStatus }) {
  const [value, setValue] = useState(current);
  const [saved, setSaved] = useState(false);
  return (
    <div className="grid gap-2">
      <select className="min-h-10 rounded-2xl border border-slate-200 px-3" value={value} onChange={(event) => { const status = event.target.value as OrderStatus; setValue(status); updateOrderStatus(orderId, status); setSaved(true); }}>
        {["Pedido recebido", "Em separação", "Enviado", "Entregue", "Cancelado"].map((status) => <option key={status}>{status}</option>)}
      </select>
      {saved && <span className="text-xs font-bold text-green-700">Salvo</span>}
    </div>
  );
}

export function CompanyProductsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");
  const [status, setStatus] = useState("Todos");
  const [tick, setTick] = useState(0);
  const products = companyProducts().filter((product) => (!query || product.name.toLowerCase().includes(query.toLowerCase())) && (category === "Todas" || product.category === category) && (status === "Todos" || product.status === status));
  function pause(product: Product) { updateProduct(product.id, { status: product.status === "pausado" ? "ativo" : "pausado" }); setTick(tick + 1); }
  function remove(productId: string) { deleteProduct(productId); setTick(tick + 1); }
  return (
    <>
      <Header title="Produtos cadastrados" subtitle="Gerencie catálogo, status, estoque e vendas dos produtos da sua loja parceira." />
      <Card className="grid gap-4 md:grid-cols-4"><Input label="Buscar por nome" value={query} onChange={(e) => setQuery(e.target.value)} /><Select label="Categoria" value={category} onChange={(e) => setCategory(e.target.value)}><option>Todas</option>{productCategories.map((item) => <option key={item}>{item}</option>)}</Select><Select label="Status" value={status} onChange={(e) => setStatus(e.target.value)}><option>Todos</option><option value="ativo">Ativo</option><option value="pausado">Pausado</option><option value="sem_estoque">Sem estoque</option><option value="rascunho">Rascunho</option></Select><Select label="Estoque"><option>Todos</option><option>Baixo estoque</option></Select></Card>
      <div className="grid gap-4 lg:grid-cols-2">{products.map((product) => <ProductManageCard key={product.id} product={product} onPause={() => pause(product)} onDelete={() => remove(product.id)} />)}</div>
    </>
  );
}

function ProductManageCard({ product, onPause, onDelete }: { product: Product; onPause: () => void; onDelete: () => void }) {
  return <Card className="grid gap-4 sm:grid-cols-[120px_1fr]"><ProductVisual product={product} /><div><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-xl font-black text-ink">{product.name}</h3><p className="text-sm font-semibold text-body">{product.category}</p></div><Badge>{product.status}</Badge></div><p className="mt-2 text-body">{product.shortDescription}</p><div className="mt-3 grid gap-2 text-sm sm:grid-cols-4"><strong>{money(product.promotionalPrice || product.price)}</strong><span>Estoque {product.stock}</span><span>{product.sales} vendas</span><span>★ {product.rating}</span></div><div className="mt-4 flex flex-wrap gap-2"><Button variant="secondary">Editar</Button><Button variant="secondary" onClick={onPause}>{product.status === "pausado" ? "Ativar" : "Pausar"}</Button><Button variant="ghost" onClick={onDelete}><Trash2 size={18} /> Excluir</Button></div></div></Card>;
}

function ProductVisual({ product }: { product: Product }) {
  const colors = { orange: "from-orange-brand to-orange-dark", blue: "from-sky-500 to-blue-700", green: "from-green-500 to-emerald-700", purple: "from-violet-500 to-purple-700" };
  return <div className={`grid aspect-square place-items-center rounded-[24px] bg-gradient-to-br ${colors[product.imageVariant]} p-4 text-center font-black text-white shadow-soft`}><Package /><span className="mt-2 text-sm">{product.brand}</span></div>;
}

export function NewProductPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", category: productCategories[0], shortDescription: "", description: "", price: "", promotionalPrice: "", stock: "", minStock: "", sku: "", brand: "Inclusiva Kids", ageRange: "", productType: "fisico", weight: "", dimensions: "", tags: "", notes: "", status: "ativo", imageVariant: "orange", ok: false });
  const [error, setError] = useState("");
  const update = (key: keyof typeof form, value: string | boolean) => setForm({ ...form, [key]: value });
  function submit() {
    if (!form.name || !form.category || !form.price || !form.stock || !form.shortDescription || !form.ok) { setError("Preencha nome, categoria, preço, estoque, descrição curta e confirme a responsabilidade."); return; }
    const now = new Date().toISOString();
    addProduct({ id: uid("prod"), companyId, companyName: "Inclusiva Kids", name: form.name, category: form.category, shortDescription: form.shortDescription, description: form.description || form.shortDescription, price: Number(form.price), promotionalPrice: form.promotionalPrice ? Number(form.promotionalPrice) : undefined, stock: Number(form.stock), minStock: Number(form.minStock || 1), sku: form.sku || `SKU-${Date.now()}`, brand: form.brand, ageRange: form.ageRange, productType: form.productType as Product["productType"], tags: form.tags.split(",").map((tag) => tag.trim()).filter(Boolean), imageVariant: form.imageVariant as Product["imageVariant"], status: form.status as Product["status"], rating: 0, sales: 0, createdAt: now, updatedAt: now });
    navigate("/empresa/produtos?created=1");
  }
  return (
    <>
      <Header title="Cadastrar produto" subtitle="Cadastre recursos complementares com linguagem segura, sem promessas médicas." />
      <Card className="grid gap-4">
        <div className="grid gap-4 md:grid-cols-2"><Input label="Nome do produto" value={form.name} onChange={(e) => update("name", e.target.value)} /><Select label="Categoria" value={form.category} onChange={(e) => update("category", e.target.value)}>{productCategories.map((item) => <option key={item}>{item}</option>)}</Select><Input label="Descrição curta" value={form.shortDescription} onChange={(e) => update("shortDescription", e.target.value)} /><Input label="Preço" type="number" value={form.price} onChange={(e) => update("price", e.target.value)} /><Input label="Preço promocional opcional" type="number" value={form.promotionalPrice} onChange={(e) => update("promotionalPrice", e.target.value)} /><Input label="Estoque disponível" type="number" value={form.stock} onChange={(e) => update("stock", e.target.value)} /><Input label="Estoque mínimo" type="number" value={form.minStock} onChange={(e) => update("minStock", e.target.value)} /><Input label="SKU/código interno" value={form.sku} onChange={(e) => update("sku", e.target.value)} /><Input label="Marca" value={form.brand} onChange={(e) => update("brand", e.target.value)} /><Input label="Faixa etária recomendada" value={form.ageRange} onChange={(e) => update("ageRange", e.target.value)} /><Select label="Produto físico ou digital" value={form.productType} onChange={(e) => update("productType", e.target.value)}><option value="fisico">Físico</option><option value="digital">Digital</option></Select><Input label="Peso aproximado opcional" value={form.weight} onChange={(e) => update("weight", e.target.value)} /><Input label="Dimensões opcionais" value={form.dimensions} onChange={(e) => update("dimensions", e.target.value)} /><Input label="Tags separadas por vírgula" value={form.tags} onChange={(e) => update("tags", e.target.value)} /><Select label="Placeholder visual" value={form.imageVariant} onChange={(e) => update("imageVariant", e.target.value)}><option value="orange">Card laranja</option><option value="blue">Card azul</option><option value="green">Card verde</option><option value="purple">Card roxo</option></Select><Select label="Status" value={form.status} onChange={(e) => update("status", e.target.value)}><option value="ativo">Ativo</option><option value="rascunho">Rascunho</option></Select></div>
        <Textarea label="Descrição completa" value={form.description} onChange={(e) => update("description", e.target.value)} />
        <Textarea label="Cuidados/observações" value={form.notes} onChange={(e) => update("notes", e.target.value)} />
        <label className="flex gap-3 rounded-2xl bg-orange-warm p-4 text-sm font-semibold text-body"><input type="checkbox" checked={Boolean(form.ok)} onChange={(e) => update("ok", e.target.checked)} />Confirmo que este produto não promete cura, diagnóstico ou substituição de acompanhamento profissional.</label>
        {error && <Badge className="bg-red-50 text-red-700">{error}</Badge>}
        <Button onClick={submit}>Cadastrar produto</Button>
      </Card>
    </>
  );
}

export function CompanyStockPage() {
  const [products, setProducts] = useState(companyProducts());
  function change(product: Product, delta: number) { const stock = Math.max(0, product.stock + delta); updateProductStock(product.id, stock); setProducts(companyProducts()); }
  function setMin(product: Product, minStock: number) { updateProduct(product.id, { minStock }); setProducts(companyProducts()); }
  return (
    <>
      <Header title="Estoque" subtitle="Controle quantidades disponíveis e níveis mínimos." />
      <Card className="overflow-x-auto"><table className="w-full min-w-[760px] text-left"><thead><tr className="text-sm text-body"><th className="p-3">Produto</th><th className="p-3">SKU</th><th className="p-3">Categoria</th><th className="p-3">Estoque atual</th><th className="p-3">Mínimo</th><th className="p-3">Status</th><th className="p-3">Ação</th></tr></thead><tbody>{products.map((product) => <tr key={product.id} className="border-t border-orange-soft"><td className="p-3 font-semibold text-ink">{product.name}</td><td className="p-3">{product.sku}</td><td className="p-3">{product.category}</td><td className="p-3">{product.stock}</td><td className="p-3"><input className="w-20 rounded-xl border px-2 py-1" type="number" value={product.minStock} onChange={(e) => setMin(product, Number(e.target.value))} /></td><td className="p-3"><Badge className={product.stock <= 0 ? "bg-red-50 text-red-700" : product.stock < product.minStock ? "bg-yellow-100 text-yellow-800" : ""}>{product.stock <= 0 ? "Sem estoque" : product.stock < product.minStock ? "Baixo estoque" : "Estoque normal"}</Badge></td><td className="p-3"><div className="flex gap-2"><Button variant="secondary" className="h-10 w-10 p-0" onClick={() => change(product, -1)}><Minus size={16} /></Button><Button variant="secondary" className="h-10 w-10 p-0" onClick={() => change(product, 1)}><Plus size={16} /></Button></div></td></tr>)}</tbody></table></Card>
    </>
  );
}

export function CompanyOrdersPage() {
  const orders = getCompanyOrders(companyId);
  return <><Header title="Pedidos recebidos" subtitle="Acompanhe pedidos demonstrativos feitos por famílias na loja TEA 360." /><Card><OrdersTable orders={orders} /></Card></>;
}

export function CompanySalesPage() {
  const orders = getCompanyOrders(companyId);
  const delivered = orders.filter((order) => order.status === "Entregue").length;
  const canceled = orders.filter((order) => order.status === "Cancelado").length;
  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  return (
    <>
      <Header title="Vendas" subtitle="Resumo comercial mockado da loja parceira." />
      <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">{[["Receita mensal", money(8420)], ["Receita total", money(revenue || 24750)], ["Ticket médio", money(118.5)], ["Produtos vendidos", "86"], ["Pedidos entregues", String(delivered)], ["Pedidos cancelados", String(canceled)]].map(([t, v]) => <Card key={t}><p className="text-sm font-semibold text-body">{t}</p><strong className="mt-2 block text-2xl text-ink">{v}</strong></Card>)}</div>
      <Card><h2 className="text-2xl font-black text-ink">Resumo por categoria</h2><div className="mt-4 grid gap-4">{mockSalesSummary.map(([label, value]) => <ProgressBar key={label} label={`${label}: ${money(Number(value))}`} value={Math.min(100, Number(value) / 40)} />)}</div></Card>
    </>
  );
}

export function CompanyProfilePage() {
  const saved = storage.get<CompanyProfile>(keys.companyProfile, { id: companyId, name: "Inclusiva Kids", cnpj: "", responsibleName: "", email: "", phone: "", city: "", state: "", segment: "", description: "", exchangePolicy: "", averageShippingInfo: "", website: "", instagram: "" });
  const [profile, setProfile] = useState(saved);
  const [savedMsg, setSavedMsg] = useState(false);
  const update = (key: keyof CompanyProfile, value: string) => setProfile({ ...profile, [key]: value });
  return (
    <>
      <Header title="Perfil da Empresa" subtitle="Mantenha os dados comerciais e institucionais da loja atualizados." />
      <Card className="grid gap-4"><p className="rounded-2xl bg-orange-warm p-3 text-sm font-semibold text-body">A TEA 360 poderá revisar produtos e informações antes de disponibilizá-los publicamente.</p><div className="grid gap-4 md:grid-cols-2"><Input label="Nome da empresa" value={profile.name} onChange={(e) => update("name", e.target.value)} /><Input label="CNPJ" value={profile.cnpj} onChange={(e) => update("cnpj", e.target.value)} /><Input label="Nome do responsável" value={profile.responsibleName} onChange={(e) => update("responsibleName", e.target.value)} /><Input label="E-mail comercial" value={profile.email} onChange={(e) => update("email", e.target.value)} /><Input label="Telefone" value={profile.phone} onChange={(e) => update("phone", e.target.value)} /><Input label="Cidade" value={profile.city} onChange={(e) => update("city", e.target.value)} /><Input label="Estado" value={profile.state} onChange={(e) => update("state", e.target.value)} /><Input label="Segmento" value={profile.segment} onChange={(e) => update("segment", e.target.value)} /><Input label="Prazo médio de envio informativo" value={profile.averageShippingInfo} onChange={(e) => update("averageShippingInfo", e.target.value)} /><Input label="Instagram/site opcional" value={profile.instagram || profile.website || ""} onChange={(e) => update("instagram", e.target.value)} /></div><Textarea label="Descrição da empresa" value={profile.description} onChange={(e) => update("description", e.target.value)} /><Textarea label="Política de troca resumida" value={profile.exchangePolicy} onChange={(e) => update("exchangePolicy", e.target.value)} /><Button onClick={() => { storage.set(keys.companyProfile, profile); setSavedMsg(true); }}>Salvar perfil</Button>{savedMsg && <Badge className="bg-green-100 text-green-800">Perfil salvo com sucesso.</Badge>}</Card>
    </>
  );
}

export function AdminPage() {
  const stats = [["Famílias cadastradas", "124"], ["Profissionais cadastrados", "37"], ["Agendamentos", "58"], ["Conteúdos publicados", "22"], ["Novas solicitações", "14"]];
  const rows = ["Famílias", "Profissionais", "Agendamentos", "Conteúdos"];
  return (
    <div className="min-h-screen bg-orange-warm p-4 sm:p-8">
      <div className="mx-auto grid max-w-7xl gap-6">
        <Header title="Admin TEA 360" subtitle="Dashboard administrativo mockado, sem CRUD real." />
        <div className="grid gap-4 md:grid-cols-5">{stats.map(([t, v]) => <Card key={t} className="p-4"><p className="text-sm font-semibold">{t}</p><strong className="text-3xl text-ink">{v}</strong></Card>)}</div>
        {rows.map((title) => <Card key={title}><h2 className="text-xl font-black text-ink">{title}</h2><div className="mt-4 overflow-x-auto"><table className="w-full min-w-[520px] text-left"><thead><tr className="text-sm text-body"><th className="p-3">Nome</th><th className="p-3">Status</th><th className="p-3">Atualizado</th></tr></thead><tbody>{[1, 2, 3].map((n) => <tr key={n} className="border-t border-orange-soft"><td className="p-3">{title} exemplo {n}</td><td className="p-3"><Badge>Ativo</Badge></td><td className="p-3">Hoje</td></tr>)}</tbody></table></div></Card>)}
      </div>
    </div>
  );
}
