import { Outlet } from "react-router";

import AdminHeader from "@/components/admin/header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import AdminSidebar from "@/components/admin/sidebar-items";

export default function AdminDashboardLayout() {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <SidebarInset className="bg-cream m-0!">
        <AdminHeader />
        <main className="bg-cream py-4">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
