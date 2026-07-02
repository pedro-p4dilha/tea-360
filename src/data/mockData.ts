import { CommunityPost, ContentItem, Order, Product, Professional } from "../types";

export const professionals: Professional[] = [
  { id: "ana", name: "Dra. Ana Oliveira", specialty: "Psicóloga", city: "São Paulo", mode: "Online", rating: 4.9, availability: "Esta semana", tags: ["TEA", "famílias", "avaliação"], bio: "Atua com orientação familiar, desenvolvimento infantil e organização da jornada de cuidado." },
  { id: "lucas", name: "Dr. Lucas Ferreira", specialty: "Neuropediatra", city: "Campinas", mode: "Presencial", rating: 4.8, availability: "Próxima semana", tags: ["desenvolvimento", "rotina"], bio: "Apoia famílias na leitura clínica do desenvolvimento e no encaminhamento responsável." },
  { id: "marina", name: "Fga. Marina Souza", specialty: "Fonoaudióloga", city: "Rio de Janeiro", mode: "Híbrido", rating: 4.9, availability: "Hoje", tags: ["comunicação", "CAA"], bio: "Especialista em comunicação, linguagem funcional e parceria com escola e família." },
  { id: "camila", name: "Camila Rocha", specialty: "Terapeuta ocupacional", city: "Belo Horizonte", mode: "Online", rating: 4.7, availability: "Esta semana", tags: ["sensorial", "autonomia"], bio: "Foco em autorregulação, independência cotidiana e adaptações de rotina." },
  { id: "juliana", name: "Juliana Alves", specialty: "Psicopedagoga", city: "Curitiba", mode: "Híbrido", rating: 4.8, availability: "Próxima semana", tags: ["escola", "inclusão"], bio: "Trabalha com inclusão escolar, plano pedagógico e comunicação com equipes." },
  { id: "rafael", name: "Dr. Rafael Martins", specialty: "Psiquiatra", city: "Recife", mode: "Online", rating: 4.6, availability: "Agenda limitada", tags: ["saúde mental", "família"], bio: "Atendimento cuidadoso para famílias, sempre integrado ao acompanhamento multiprofissional." },
  { id: "beatriz", name: "Beatriz Lima", specialty: "Nutricionista", city: "Salvador", mode: "Presencial", rating: 4.7, availability: "Esta semana", tags: ["alimentação", "seletividade"], bio: "Acolhe desafios alimentares sem culpa, com planos graduais e possíveis." },
];

export const contents: ContentItem[] = [
  { id: "tea", title: "Primeiros passos após suspeita ou diagnóstico", category: "Entendendo o TEA", readTime: "6 min", level: "basico", summary: "Como organizar informações, dúvidas e próximas conversas com profissionais.", body: "O início da jornada pode trazer muitas perguntas. Uma forma segura de começar é reunir histórico, observar rotinas, registrar pontos fortes e listar dúvidas para profissionais habilitados. O TEA 360 ajuda a organizar esse caminho, mas não substitui avaliação profissional." },
  { id: "rotina", title: "Rotina visual sem sobrecarregar a família", category: "Rotina", readTime: "5 min", level: "basico", summary: "Ideias simples para previsibilidade no dia a dia.", body: "Rotinas visuais podem apoiar previsibilidade quando são simples, consistentes e ajustadas à realidade da casa. Comece com poucos momentos importantes e observe o que funciona melhor para a pessoa e para a família." },
  { id: "comunicacao", title: "Comunicação funcional e escolhas", category: "Comunicação", readTime: "7 min", level: "intermediario", summary: "Estratégias gerais para valorizar iniciativas de comunicação.", body: "Comunicação inclui fala, gestos, apontar, imagens e outros recursos. Valorizar tentativas e oferecer escolhas claras pode reduzir frustração. Para recursos específicos, busque orientação de fonoaudiologia." },
  { id: "escola", title: "Conversas produtivas com a escola", category: "Escola", readTime: "6 min", level: "basico", summary: "Como preparar uma reunião com foco em apoio e colaboração.", body: "Leve exemplos concretos, combine prioridades e registre os combinados. A inclusão acontece melhor quando família, escola e profissionais compartilham informações com consentimento." },
  { id: "direitos", title: "Documentos e direitos: por onde começar", category: "Direitos", readTime: "8 min", level: "basico", summary: "Uma visão organizada, sem juridiquês.", body: "Guarde laudos, relatórios e comprovantes em local seguro. Direitos podem variar conforme contexto e município; procure serviços oficiais ou profissionais qualificados para orientação jurídica ou social." },
  { id: "crises", title: "Acolhimento em momentos de desorganização", category: "Crises e autorregulação", readTime: "5 min", level: "intermediario", summary: "Postura cuidadosa para observar sinais e reduzir exigências.", body: "Momentos de desorganização pedem segurança, redução de estímulos e escuta do contexto. Registre sinais anteriores e converse com profissionais para construir combinados adequados." },
];

export const groups = ["Famílias em início de jornada", "Escola e inclusão", "Rotina e comportamento", "Apoio emocional dos cuidadores", "Direitos e benefícios"];

export const posts: CommunityPost[] = [
  { id: "p1", author: "Mariana P.", group: groups[0], text: "Hoje consegui organizar os documentos em uma pasta única. Parece pequeno, mas trouxe muito alívio.", date: "Hoje" },
  { id: "p2", author: "Carlos R.", group: groups[1], text: "Marcamos uma reunião com a escola usando uma lista de prioridades. A conversa ficou bem mais objetiva.", date: "Ontem" },
];

export const assessmentCategories = ["Comunicação", "Interação social", "Rotina e previsibilidade", "Sensibilidade sensorial", "Sono", "Alimentação", "Escola", "Autonomia"];

export const journey = ["Entrar", "Entender", "Conectar", "Cuidar", "Planejar", "Apoiar", "Acompanhar", "Transformar"];

export const ebookTopics = [
  "Atualização sobre TEA",
  "Práticas interprofissionais",
  "Navegação do cuidado",
  "Comunicação e acolhimento",
  "Integração entre família, escola e profissionais",
];

export const productCategories = [
  "Rotina e organização",
  "Comunicação visual",
  "Sensorial",
  "Brinquedos educativos",
  "Livros e materiais",
  "Segurança e identificação",
  "Tecnologia assistiva",
  "Materiais escolares",
  "Autonomia diária",
  "Apoio para profissionais",
];

export const mockCompanies = [
  { id: "empresa-demo", name: "Inclusiva Kids" },
  { id: "rotina-facil", name: "Rotina Fácil" },
  { id: "sensorial-care", name: "Sensorial Care" },
  { id: "educatea", name: "EducaTEA Materiais" },
  { id: "autonomia-store", name: "Autonomia Store" },
];

const now = new Date().toISOString();

export const mockProducts: Product[] = [
  { id: "prod-rotina", companyId: "empresa-demo", companyName: "Inclusiva Kids", name: "Quadro de Rotina Visual", category: "Rotina e organização", shortDescription: "Apoia a organização visual da rotina diária.", description: "Quadro com peças removíveis para organizar momentos do dia, combinados e transições de forma visual e acolhedora.", price: 89.9, promotionalPrice: 79.9, stock: 12, minStock: 4, sku: "ROT-001", brand: "Inclusiva Kids", ageRange: "3+ anos", productType: "fisico", tags: ["rotina", "visual", "organização"], imageVariant: "orange", status: "ativo", rating: 4.8, sales: 34, createdAt: now, updatedAt: now },
  { id: "prod-cartoes", companyId: "educatea", companyName: "EducaTEA Materiais", name: "Cartões de Comunicação Visual", category: "Comunicação visual", shortDescription: "Facilita escolhas e comunicação por imagens.", description: "Conjunto de cartões ilustrados para apoiar comunicação funcional, escolhas e combinados de rotina.", price: 49.9, stock: 20, minStock: 5, sku: "COM-002", brand: "EducaTEA", ageRange: "2+ anos", productType: "fisico", tags: ["comunicação", "imagens", "CAA"], imageVariant: "blue", status: "ativo", rating: 4.7, sales: 28, createdAt: now, updatedAt: now },
  { id: "prod-sensorial", companyId: "sensorial-care", companyName: "Sensorial Care", name: "Kit Sensorial de Apoio", category: "Sensorial", shortDescription: "Recursos complementares para autorregulação.", description: "Kit com itens táteis e visuais que podem apoiar pausas sensoriais e momentos de organização, sempre com supervisão responsável.", price: 129.9, stock: 4, minStock: 5, sku: "SEN-003", brand: "Sensorial Care", ageRange: "4+ anos", productType: "fisico", tags: ["sensorial", "apoio", "rotina"], imageVariant: "green", status: "ativo", rating: 4.9, sales: 41, createdAt: now, updatedAt: now },
  { id: "prod-livro", companyId: "educatea", companyName: "EducaTEA Materiais", name: "Livro de Atividades Inclusivas", category: "Livros e materiais", shortDescription: "Atividades simples para família, escola e profissionais.", description: "Livro com propostas de atividades inclusivas para apoiar interação, autonomia e participação em diferentes contextos.", price: 59.9, stock: 16, minStock: 4, sku: "LIV-004", brand: "EducaTEA", ageRange: "5+ anos", productType: "fisico", tags: ["atividades", "escola", "família"], imageVariant: "purple", status: "ativo", rating: 4.6, sales: 18, createdAt: now, updatedAt: now },
  { id: "prod-pulseira", companyId: "autonomia-store", companyName: "Autonomia Store", name: "Pulseira de Identificação", category: "Segurança e identificação", shortDescription: "Identificação complementar para passeios e eventos.", description: "Pulseira ajustável com espaço para dados essenciais de contato, pensada como apoio complementar de segurança.", price: 39.9, stock: 30, minStock: 8, sku: "SEG-005", brand: "Autonomia Store", ageRange: "Todas", productType: "fisico", tags: ["identificação", "segurança", "passeios"], imageVariant: "orange", status: "ativo", rating: 4.8, sales: 25, createdAt: now, updatedAt: now },
  { id: "prod-timer", companyId: "rotina-facil", companyName: "Rotina Fácil", name: "Timer Visual Infantil", category: "Rotina e organização", shortDescription: "Ajuda a visualizar passagem de tempo.", description: "Timer visual para apoiar combinados de transição e previsibilidade em atividades diárias.", price: 74.9, stock: 9, minStock: 3, sku: "ROT-006", brand: "Rotina Fácil", ageRange: "3+ anos", productType: "fisico", tags: ["tempo", "rotina", "transição"], imageVariant: "blue", status: "ativo", rating: 4.7, sales: 31, createdAt: now, updatedAt: now },
  { id: "prod-abafador", companyId: "sensorial-care", companyName: "Sensorial Care", name: "Abafador de Ruído Infantil", category: "Sensorial", shortDescription: "Pode apoiar conforto em ambientes ruidosos.", description: "Abafador ajustável para reduzir estímulos sonoros em ambientes intensos, sem substituir avaliação profissional.", price: 119.9, stock: 7, minStock: 5, sku: "SEN-007", brand: "Sensorial Care", ageRange: "4+ anos", productType: "fisico", tags: ["ruído", "sensorial", "ambientes"], imageVariant: "green", status: "ativo", rating: 4.8, sales: 22, createdAt: now, updatedAt: now },
  { id: "prod-prancha", companyId: "empresa-demo", companyName: "Inclusiva Kids", name: "Prancha de Comunicação", category: "Comunicação visual", shortDescription: "Recurso visual para escolhas e necessidades.", description: "Prancha laminada com símbolos simples para apoiar comunicação em casa, escola e atendimentos.", price: 69.9, stock: 14, minStock: 4, sku: "COM-008", brand: "Inclusiva Kids", ageRange: "3+ anos", productType: "fisico", tags: ["prancha", "comunicação", "visual"], imageVariant: "purple", status: "ativo", rating: 4.9, sales: 37, createdAt: now, updatedAt: now },
];

export const mockOrders: Order[] = [
  {
    id: "PED-TEA-1001",
    familyId: "family-demo",
    familyName: "Família Lima",
    companyId: "empresa-demo",
    companyName: "Inclusiva Kids",
    items: [{ productId: "prod-rotina", productName: "Quadro de Rotina Visual", quantity: 1, unitPrice: 79.9, total: 79.9 }],
    subtotal: 79.9,
    total: 79.9,
    shippingAddress: { name: "Mariana Lima", cep: "01000-000", street: "Rua das Flores", number: "120", neighborhood: "Centro", city: "São Paulo", state: "SP", phone: "(11) 99999-0000" },
    paymentMethod: "Pix",
    status: "Pedido recebido",
    createdAt: now,
  },
];

export const mockSalesSummary = [
  ["Sensorial", 3200],
  ["Comunicação visual", 2100],
  ["Rotina e organização", 1850],
  ["Segurança e identificação", 1270],
];
