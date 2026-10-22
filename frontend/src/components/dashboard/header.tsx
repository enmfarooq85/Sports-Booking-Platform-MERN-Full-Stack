import { SidebarTrigger } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import LOGO from "@/assets/playbook-logo-light-bg.png";

export  default function DashboardHeader({
  role = "User",
  userName = "You",
}: {
  role: string;
  userName: string;
}) {
  return (
    <header className="bg-cream sticky top-0 z-40 h-(--header-height) shrink-0 items-center border-b border-black/5 py-2">
      <div className="flex w-full items-center px-2 lg:px-4">
        <div className="flex items-center gap-3">
          <SidebarTrigger className="bg-lime1 h-9 w-9 cursor-pointer rounded-xl text-black" />

          <img
            src={LOGO}
            width={110}
            height={32}
            alt="Playbook"
            className="h-8 w-auto object-contain"
          />
        </div>
        <div className="ml-auto flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="max-w-40 truncate text-sm font-semibold text-black">
              {userName}
            </p>

            <p className="text-[10px] font-medium tracking-[0.14em] text-black/35 uppercase">
              {role}
            </p>
          </div>
          <Avatar className="h-9 w-9 rounded-xl">
            <AvatarImage
              src={`https://avatar.iran.liara.run/username?username=${encodeURIComponent(
                userName
              )}`}
              alt={userName}
              className="grayscale"
            />
            <AvatarFallback className="text-cream rounded-xl bg-black text-xs font-bold">
              {userName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
