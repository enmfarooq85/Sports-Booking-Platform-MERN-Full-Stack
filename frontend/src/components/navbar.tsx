import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";

import LOGO from "@/assets/playbook-logo-dark-bg.png";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { useCurrentUser } from "@/api/queries/auth";
import { dashboardPath } from "@/constants/constants";
import { ButtonLinkComp } from "./button";
import { navbarlinks } from "@/data/data";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { data: user, isLoading } = useCurrentUser();

  if (isLoading) {
    return <header className="h-18 border-b border-white/10 bg-black" />;
  }

  const currentUser = user?.data;

  const dashboardLink =
    currentUser?.isVerified && currentUser?.hasAccess && currentUser?.role
      ? dashboardPath[currentUser.role as keyof typeof dashboardPath]
      : null;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black">
      <nav className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* LOGO */}
        <Link to="/" aria-label="PlayBook home" className="shrink-0">
          <img
            src={LOGO}
            alt="PlayBook"
            className="w-[125px] object-contain sm:w-[135px]"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center md:flex">
          <div className="flex items-center gap-8">
            {navbarlinks?.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="group relative py-2 text-sm font-medium text-white/65 transition-colors duration-200 hover:text-white"
              >
                {link.label}

                <span className="bg-lime1 absolute bottom-0 left-0 h-px w-0 transition-all duration-200 group-hover:w-full" />
              </Link>
            ))}
          </div>

          <div className="mx-8 h-5 w-px bg-white/15" />

          <div className="hidden min-w-xs items-center gap-4 md:flex">
            {dashboardLink ? (
              <ButtonLinkComp
                to={dashboardLink}
                className="border border-white text-white"
                iconClassName="bg-lime1 text-black"
              >
                Dashboard
              </ButtonLinkComp>
            ) : (
              <ButtonLinkComp
                to="/login"
                className="border border-white text-white"
                iconClassName="bg-lime1 text-black"
              >
                Login
              </ButtonLinkComp>
            )}

            <ButtonLinkComp to="/venues" className="bg-white text-black">
              Book Now
            </ButtonLinkComp>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div className="md:hidden">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger className="border-lime1/50 bg-lime1 focus-visible:ring-lime1 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border p-0 text-black shadow-none transition-all duration-200 hover:bg-white hover:text-black focus-visible:ring-2 focus-visible:outline-none">
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[88%] max-w-sm border-l border-white/10 bg-black p-0 text-white"
            >
              {/* HEADER */}
              <SheetHeader className="border-b border-white/10 px-6 py-6 text-left">
                <SheetTitle>
                  <img src={LOGO} alt="PlayBook" className="w-32.5" />
                </SheetTitle>
              </SheetHeader>

              <div className="px-6">
                {/* NAVIGATION */}
                <div className="flex flex-col">
                  {navbarlinks.map((link) => (
                    <Link
                      key={link.label}
                      to={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="group hover:text-lime1 flex items-center justify-between border-b border-white/10 py-5 text-lg font-semibold text-white transition-colors duration-200"
                    >
                      {link.label}

                      <ArrowUpRight
                        size={18}
                        className="group-hover:text-lime1 text-white/30 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  ))}
                </div>

                {/* ACTIONS */}
                <div className="mt-8 space-y-3">
                  {dashboardLink ? (
                    <ButtonLinkComp
                      to={dashboardLink}
                      className="border border-white text-white"
                      iconClassName="bg-lime1 text-black"
                    >
                      Dashboard
                    </ButtonLinkComp>
                  ) : (
                    <ButtonLinkComp
                      to="/login"
                      className="border border-white text-white"
                      iconClassName="bg-lime1 text-black"
                    >
                      Login
                    </ButtonLinkComp>
                  )}

                  <ButtonLinkComp to="/venues" className="bg-white text-black">
                    Book Now
                  </ButtonLinkComp>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
