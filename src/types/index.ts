export type AccessType = "familia" | "profissional" | "empresa";
export type UserRole = AccessType;

export type SessionUser = {
  name: string;
  email: string;
  type: AccessType;
};

export type FamilyProfile = {
  guardian: string;
  city: string;
  state: string;
  phone: string;
  childName: string;
  age: string;
  diagnosis: string;
  supportLevel: string;
  needs: string[];
  goal: string;
};

export type Professional = {
  id: string;
  name: string;
  specialty: string;
  city: string;
  mode: "Online" | "Presencial" | "Híbrido";
  rating: number;
  availability: string;
  tags: string[];
  bio: string;
};

export type ContentItem = {
  id: string;
  title: string;
  category: string;
  readTime: string;
  level: "basico" | "intermediario";
  summary: string;
  body: string;
};

export type AssessmentResult = {
  scores: Record<string, number>;
  priorities: string[];
  createdAt: string;
};

export type WeeklyRecord = {
  id: string;
  date: string;
  note: number;
  text: string;
};

export type CommunityPost = {
  id: string;
  author: string;
  group: string;
  text: string;
  date: string;
};

export type ProductStatus = "ativo" | "pausado" | "rascunho" | "sem_estoque";
export type ProductType = "fisico" | "digital";

export type Product = {
  id: string;
  companyId: string;
  companyName: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  price: number;
  promotionalPrice?: number;
  stock: number;
  minStock: number;
  sku: string;
  brand: string;
  ageRange: string;
  productType: ProductType;
  tags: string[];
  imageVariant: "orange" | "blue" | "green" | "purple";
  status: ProductStatus;
  rating: number;
  sales: number;
  createdAt: string;
  updatedAt: string;
};

export type CartItem = {
  productId: string;
  quantity: number;
};

export type ShippingAddress = {
  name: string;
  cpf?: string;
  cep: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  phone: string;
};

export type OrderItem = {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
};

export type OrderStatus = "Pedido recebido" | "Em separação" | "Enviado" | "Entregue" | "Cancelado";

export type Order = {
  id: string;
  familyId: string;
  familyName: string;
  companyId: string;
  companyName: string;
  items: OrderItem[];
  subtotal: number;
  total: number;
  shippingAddress: ShippingAddress;
  paymentMethod: "Pix" | "Cartão de crédito" | "Boleto";
  status: OrderStatus;
  createdAt: string;
};

export type CompanyProfile = {
  id: string;
  name: string;
  cnpj: string;
  responsibleName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  segment: string;
  description: string;
  exchangePolicy: string;
  averageShippingInfo: string;
  website?: string;
  instagram?: string;
};

export type ShippingRequest = {
  id: string;
  responsibleName: string;
  phone: string;
  address: Address;
  status: string;
  createdAt: string;
};

export type FamilyContactRequest = {
  id: string;
  postId: string;
  reason: string;
  message: string;
  createdAt: string;
};

export type EbookDownload = {
  id: string;
  name?: string;
  email?: string;
  profile?: AccessType;
  type: "download" | "email";
  createdAt: string;
};

export type Address = {
  cep: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
};

export type AutismIdCard = {
  id: string;
  cardNumber: string;
  photoVariant: "orange" | "blue" | "green" | "purple";
  fullName: string;
  socialName?: string;
  cpf: string;
  birthDate: string;
  legalGuardianName: string;
  relationship: string;
  emergencyPhone1: string;
  emergencyPhone2: string;
  medicalContactName?: string;
  medicalContactPhone?: string;
  bloodType: string;
  allergies: string;
  continuousMedication: string;
  crisisInfo: string[];
  crisisObservations: string;
  address: Address;
  issueDate: string;
  issuingOrganization: string;
  guardianSignatureName: string;
  createdAt: string;
  updatedAt: string;
};

export type EmergencyContact = {
  name: string;
  relationship: string;
  phone: string;
};

export type TherapyTeamContact = {
  name: string;
  specialty: string;
  phone: string;
  email?: string;
};

export type AuthorizedDocument = {
  id: string;
  name: string;
  authorized: boolean;
  description?: string;
};

export type DigitalAutismProfile = {
  cardNumber: string;
  preferredCommunication: string[];
  understoodLanguages: string[];
  presentationVideoUrl?: string;
  properApproach: string;
  supportNeeds: string[];
  extraEmergencyContacts: EmergencyContact[];
  authorizedDocuments: AuthorizedDocument[];
  guardianLocationEnabled: boolean;
  guardianManualLocation?: string;
  therapyTeamContacts: TherapyTeamContact[];
  emergencyPlan: string;
  individualizedNotes: string;
  updatedAt: string;
};
