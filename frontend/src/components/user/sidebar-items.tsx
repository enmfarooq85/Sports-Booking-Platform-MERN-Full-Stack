import { BookMarked, SquareDashedKanban } from "lucide-react";

import DashboardSidebarItems from "@/components/dashboard/sidebar-items";

const userSidebarItems = [
  {
    title: "Dashboard",
    url: "/user/dashboard",
    icon: SquareDashedKanban,
  },
  {
    title: "Bookings",
    url: "/user/dashboard/booking",
    icon: BookMarked,
  },
];

export default function UserSidebar() {
  return <DashboardSidebarItems items={userSidebarItems} />;
}
