import { House, LogOut, type LucideIcon } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";
import DashboardSidebar from "@/components/dashboard/sidebar";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useLogout } from "@/api/mutations/auth";

export type DashboardSidebarItem = {
  title?: string;
  url: string;
  icon: LucideIcon;
};

type DashboardSidebarProps = React.ComponentProps<typeof Sidebar> & {
  items: DashboardSidebarItem[];
};

export default function DashboardSidebarItems({
  items,
  ...props
}: DashboardSidebarProps) {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { mutate: logoutUser } = useLogout();

  const handleLogout = () => {
    logoutUser(undefined, {
      onSuccess: () => {
        navigate("/login", { replace: true });
      },
    });
  };

  return (
    <Sidebar
      collapsible="offcanvas"
      {...props}
      className="rounded-2xl bg-black"
    >
      <SidebarContent className={`${isMobile ? "bg-black" : ""}`}>
        <DashboardSidebar items={items} />
      </SidebarContent>
      <SidebarFooter
        className={`border-black1 gap-1 border-t ${isMobile ? "bg-black" : " "}`}
      >
        <Link
          to="/"
          className="hover:bg-lime flex h-10 items-center justify-center rounded-2xl px-3 text-sm font-medium text-white/60 transition-colors hover:text-black"
        >
          <House className="size-6!" />
        </Link>

        <Button
          onClick={handleLogout}
          type="button"
          className="hover:bg-lime h-10 cursor-pointer rounded-2xl px-3 text-white/60 transition-colors hover:text-black"
        >
          <LogOut className="size-6!" />
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
