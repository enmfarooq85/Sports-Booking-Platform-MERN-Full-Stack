import { Link, useLocation } from "react-router";
import { type LucideIcon } from "lucide-react";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export default function DashboardSidebar({
  items,
}: {
  items: {
    title?: string;
    url: string;
    icon?: LucideIcon;
  }[];
}) {
  const location = useLocation();
  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu className="gap-4">
          {items.map((item) => {
            const isActive = location?.pathname === item.url;
            return (
              <SidebarMenuItem key={item.url}>
                <Link to={item.url}>
                  <SidebarMenuButton
                    tooltip={item.title}
                    className={`flex cursor-pointer items-center justify-center rounded-2xl py-6 ${
                      isActive ? "bg-lime text-black" : "text-white"
                    }`}
                  >
                    {item.icon && <item.icon className="size-6!" />}
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
