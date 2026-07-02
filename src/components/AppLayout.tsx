import { Outlet } from "react-router-dom";
import { MobileNav } from "./MobileNav";
import { Sidebar } from "./Sidebar";

export function AppLayout() {
  return (
    <div className="min-h-screen bg-orange-warm lg:flex">
      <Sidebar />
      <main className="w-full pb-28 lg:pb-0">
        <div className="mx-auto grid max-w-7xl gap-6 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
      <MobileNav />
    </div>
  );
}
