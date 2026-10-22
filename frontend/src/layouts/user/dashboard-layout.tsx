import { Outlet } from "react-router";

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import UserSidebar from "@/components/user/sidebar-items";
import UserHeader from "@/components/user/header";

export default function UserDashboardLayout() {
  return (
    <SidebarProvider>
      <UserSidebar />
      <SidebarInset className="bg-cream m-0!">
        <UserHeader />
        <main className="bg-cream py-4">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
