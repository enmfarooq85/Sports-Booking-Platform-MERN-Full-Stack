import { Podium, SquareDashedKanban } from "lucide-react";

import DashboardSidebarItems from "@/components/dashboard/sidebar-items";

const vendorSidebarItems = [
  {
    title: "Dashboard",
    url: "/vendor/dashboard",
    icon: SquareDashedKanban,
  },
  {
    title: "Venues",
    url: "/vendor/dashboard/venues",
    icon: Podium,
  },
];

export default function VendorSidebar() {
  return <DashboardSidebarItems items={vendorSidebarItems} />;
}
