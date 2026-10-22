import { Outlet } from "react-router";

import VendorHeader from "@/components/vendor/header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import VendorSidebar from "@/components/vendor/sidebar-items";

export default function VendorDashboardLayout() {
  return (
    <SidebarProvider>
      <VendorSidebar />
      <SidebarInset className="bg-cream m-0!">
        <VendorHeader />
        <main className="bg-cream py-4">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
