import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/AppLayout";
import { AdminPage, AssessmentPage, CarePlanPage, CartPage, CheckoutPage, CommunityPage, CompanyDashboard, CompanyLayout, CompanyOrdersPage, CompanyProductsPage, CompanyProfilePage, CompanySalesPage, CompanyStockPage, ContentsPage, DigitalIdPage, EbookPage, FamilyDashboard, FamilyOrdersPage, NewProductPage, ProductsMarketplacePage, ProfessionalDashboard, ProfessionalsPage, ProgressPage, PublicDigitalCardPage, TeleorientationPage } from "./pages/AppPages";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { OnboardingFamily } from "./pages/OnboardingFamily";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/onboarding/familia" element={<OnboardingFamily />} />
      <Route path="/profissional/dashboard" element={<ProfessionalDashboard />} />
      <Route path="/empresa" element={<CompanyLayout />}>
        <Route index element={<Navigate to="/empresa/dashboard" replace />} />
        <Route path="dashboard" element={<CompanyDashboard />} />
        <Route path="produtos" element={<CompanyProductsPage />} />
        <Route path="produtos/novo" element={<NewProductPage />} />
        <Route path="estoque" element={<CompanyStockPage />} />
        <Route path="pedidos" element={<CompanyOrdersPage />} />
        <Route path="vendas" element={<CompanySalesPage />} />
        <Route path="perfil" element={<CompanyProfilePage />} />
      </Route>
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/public/carteira/:cardNumber" element={<PublicDigitalCardPage />} />
      <Route path="/app" element={<AppLayout />}>
        <Route index element={<Navigate to="/app/dashboard" replace />} />
        <Route path="dashboard" element={<FamilyDashboard />} />
        <Route path="avaliacao" element={<AssessmentPage />} />
        <Route path="profissionais" element={<ProfessionalsPage />} />
        <Route path="teleorientacao" element={<TeleorientationPage />} />
        <Route path="plano" element={<CarePlanPage />} />
        <Route path="conteudos" element={<ContentsPage />} />
        <Route path="ebook" element={<EbookPage />} />
        <Route path="produtos" element={<ProductsMarketplacePage />} />
        <Route path="carrinho" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="pedidos" element={<FamilyOrdersPage />} />
        <Route path="progresso" element={<ProgressPage />} />
        <Route path="comunidade" element={<CommunityPage />} />
        <Route path="identificacao" element={<DigitalIdPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
