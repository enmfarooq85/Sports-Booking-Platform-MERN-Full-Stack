import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Mail,
  ShieldCheck,
  UserRound,
  XCircle,
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { Separator } from "@/components/ui/separator";

import type { User } from "@/types/admin/user";

export default function ViewUserDrawer({
  user,
  open,
  setOpen,
}: {
  user: User | null;
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  if (!user) return null;

  const formattedCreatedAt = new Date(user.createdAt).toLocaleDateString(
    "en-US",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );

  const formattedUpdatedAt = new Date(user.updatedAt).toLocaleDateString(
    "en-US",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="bg-cream w-full border-l border-black/10 p-0 text-black sm:max-w-xl"
      >
        {/* HEADER */}

        <SheetHeader className="bg-cream border-b border-black/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#c8f451] text-black">
              <UserRound className="h-4 w-4" />
            </div>

            <div>
              <SheetTitle className="text-lg font-semibold text-black">
                User Details
              </SheetTitle>

              <SheetDescription className="mt-0.5 text-xs text-black/40">
                Complete information about this user
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        {/* CONTENT */}

        <div className="h-[calc(100vh-100px)] overflow-y-auto">
          <div className="space-y-6 p-6">
            {/* PROFILE */}

            <div className="flex items-center gap-4 rounded-2xl bg-white p-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#c8f451] text-black">
                <UserRound className="h-7 w-7" strokeWidth={1.8} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate text-xl font-bold tracking-tight text-black">
                      {user.name || "Unknown User"}
                    </h2>

                    <p className="mt-1 truncate text-sm text-black/40">
                      {user.email}
                    </p>
                  </div>

                  <RoleBadge role={user.role} />
                </div>
              </div>
            </div>

            {/* USER ID */}

            <div className="rounded-xl bg-white px-4 py-3">
              <p className="text-[10px] font-bold tracking-[0.15em] text-black/35 uppercase">
                User ID
              </p>

              <p className="mt-1 text-xs font-medium break-all text-black/60">
                {user._id}
              </p>
            </div>

            <Separator className="bg-black/10" />

            {/* CONTACT */}

            <Section title="Contact Information" icon={Mail}>
              <div className="rounded-xl bg-white p-4">
                <div className="flex items-center gap-3">
                  <div className="bg-cream flex h-9 w-9 shrink-0 items-center justify-center rounded-full">
                    <Mail className="h-4 w-4 text-black/50" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-black/40">Email address</p>

                    <p className="mt-0.5 truncate text-sm font-medium text-black">
                      {user.email}
                    </p>
                  </div>
                </div>
              </div>
            </Section>

            {/* ACCOUNT STATUS */}

            <Section title="Account Status" icon={ShieldCheck}>
              <div className="grid grid-cols-2 gap-3">
                <StatusCard
                  label="Access"
                  active={user.hasAccess}
                  activeLabel="Allowed"
                  inactiveLabel="Restricted"
                  activeIcon={CheckCircle2}
                  inactiveIcon={XCircle}
                />

                <StatusCard
                  label="Verification"
                  active={user.isVerified}
                  activeLabel="Verified"
                  inactiveLabel="Unverified"
                  activeIcon={CheckCircle2}
                  inactiveIcon={Clock3}
                />
              </div>
            </Section>

            {/* ROLE */}

            <Section title="Account Role" icon={UserRound}>
              <div className="rounded-xl bg-white p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-black/40">Current role</p>

                    <p className="mt-1 text-sm font-semibold text-black">
                      {user.role === "vendor" ? "Vendor" : "User"}
                    </p>
                  </div>

                  <RoleBadge role={user.role} />
                </div>
              </div>
            </Section>

            <Separator className="bg-black/10" />

            {/* DATES */}

            <Section title="Account Activity" icon={CalendarDays}>
              <div className="space-y-3">
                {/* CREATED */}

                <div className="flex items-center justify-between rounded-xl bg-white px-4 py-3">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-black/40" />

                    <span className="text-xs text-black/40">
                      Account created
                    </span>
                  </div>

                  <span className="text-xs font-medium text-black/60">
                    {formattedCreatedAt}
                  </span>
                </div>

                {/* UPDATED */}

                <div className="flex items-center justify-between rounded-xl bg-white px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Clock3 className="h-4 w-4 text-black/40" />

                    <span className="text-xs text-black/40">Last updated</span>
                  </div>

                  <span className="text-xs font-medium text-black/60">
                    {formattedUpdatedAt}
                  </span>
                </div>
              </div>
            </Section>

            {/* SECURITY NOTE */}

            <div className="rounded-2xl bg-black px-5 py-4">
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#c8f451]">
                  <ShieldCheck className="h-4 w-4 text-black" />
                </div>

                <div>
                  <p className="text-xs font-semibold text-white">
                    Account security
                  </p>

                  <p className="mt-1 text-xs leading-5 text-white/50">
                    Authentication tokens and other sensitive credentials are
                    not displayed here.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION                                                                    */
/* -------------------------------------------------------------------------- */

function Section({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-3 flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#c8f451]">
          <Icon className="h-3.5 w-3.5 text-black" />
        </div>

        <h3 className="text-sm font-semibold text-black">{title}</h3>
      </div>

      {children}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* ROLE BADGE                                                                 */
/* -------------------------------------------------------------------------- */

function RoleBadge({ role }: { role: "user" | "vendor" }) {
  const isVendor = role === "vendor";

  return (
    <div
      className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
        isVendor ? "bg-[#c8f451] text-black" : "bg-black/5 text-black/50"
      }`}
    >
      {isVendor ? "Vendor" : "User"}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* STATUS CARD                                                                */
/* -------------------------------------------------------------------------- */

function StatusCard({
  label,
  active,
  activeLabel,
  inactiveLabel,
  activeIcon: ActiveIcon,
  inactiveIcon: InactiveIcon,
}: {
  label: string;
  active: boolean;
  activeLabel: string;
  inactiveLabel: string;
  activeIcon: React.ElementType;
  inactiveIcon: React.ElementType;
}) {
  const Icon = active ? ActiveIcon : InactiveIcon;

  return (
    <div className="rounded-xl bg-white p-4">
      <p className="text-xs text-black/40">{label}</p>

      <div className="mt-2 flex items-center gap-2">
        <Icon
          className={`h-4 w-4 ${active ? "text-black" : "text-black/30"}`}
        />

        <span
          className={`text-sm font-medium ${
            active ? "text-black" : "text-black/40"
          }`}
        >
          {active ? activeLabel : inactiveLabel}
        </span>
      </div>
    </div>
  );
}
