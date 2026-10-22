import { BookMarked, Podium, SquareDashedKanban, Users } from "lucide-react";

import DashboardSidebarItems from "@/components/dashboard/sidebar-items";

const adminSidebarItems = [
  {
    title: "Dashboard",
    url: "/admin/dashboard",
    icon: SquareDashedKanban,
  },
  {
    title: "Users",
    url: "/admin/dashboard/users",
    icon: Users,
  },
  {
    title: "Users",
    url: "/admin/dashboard/venues",
    icon: Podium,
  },
   {
    title: "Users",
    url: "/admin/dashboard/bookings",
    icon: BookMarked,
  },

];

export default function AdminSidebar() {
  return <DashboardSidebarItems items={adminSidebarItems} />;
}
