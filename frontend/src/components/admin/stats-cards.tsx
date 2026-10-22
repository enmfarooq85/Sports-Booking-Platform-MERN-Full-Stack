import {
  CalendarCheck,
  CalendarDays,
  CircleCheck,
  CircleDollarSign,
  CircleX,
  Clock3,
  RotateCcw,
  Store,
  UserRoundCog,
  Users,
  XCircle,
} from "lucide-react";

import { useAdminMiniStats } from "@/api/queries/admin/dashboard";
import DashBoardStatsCard from "@/components/dashboard/stats-card";

export function AdminBookingStatsCards() {
  const { data: stats } = useAdminMiniStats();

  return (
    <>
      <DashBoardStatsCard
        title="Total Bookings"
        value={stats?.data?.bookings?.total ?? 0}
        icon={CalendarDays}
        description="all bookings"
      />

      <DashBoardStatsCard
        title="Pending Bookings"
        value={stats?.data?.bookings?.pending ?? 0}
        icon={Clock3}
        description="awaiting action"
      />

      <DashBoardStatsCard
        title="Confirmed Bookings"
        value={stats?.data?.bookings?.confirmed ?? 0}
        icon={CircleCheck}
        description="confirmed bookings"
      />

      <DashBoardStatsCard
        title="Completed Bookings"
        value={stats?.data?.bookings?.completed ?? 0}
        icon={CalendarCheck}
        description="completed bookings"
      />

      <DashBoardStatsCard
        title="Cancelled Bookings"
        value={stats?.data?.bookings?.cancelled ?? 0}
        icon={CircleX}
        description="cancelled bookings"
      />

      <DashBoardStatsCard
        title="Rejected Bookings"
        value={stats?.data?.bookings?.rejected ?? 0}
        icon={XCircle}
        description="rejected bookings"
      />

      <DashBoardStatsCard
        title="Expired Bookings"
        value={stats?.data?.bookings?.expired ?? 0}
        icon={Clock3}
        description="expired bookings"
      />

      <DashBoardStatsCard
        title="Today's Bookings"
        value={stats?.data?.todayBookings ?? 0}
        icon={CalendarDays}
        description="bookings today"
      />
    </>
  );
}

export function AdminVenueStatsCards() {
  const { data: stats } = useAdminMiniStats();

  return (
    <>
      <DashBoardStatsCard
        title="Total Venues"
        value={stats?.data?.venues?.total ?? 0}
        icon={Store}
        description="all venues"
      />

      <DashBoardStatsCard
        title="Active Venues"
        value={stats?.data?.venues?.active ?? 0}
        icon={CircleCheck}
        description="currently active"
      />

      <DashBoardStatsCard
        title="Inactive Venues"
        value={stats?.data?.venues?.inactive ?? 0}
        icon={CircleX}
        description="currently inactive"
      />
    </>
  );
}

export function AdminUserStatsCards() {
  const { data: stats } = useAdminMiniStats();

  return (
    <>
      <DashBoardStatsCard
        title="Total Users"
        value={stats?.data?.users?.total ?? 0}
        icon={Users}
        description="registered accounts"
      />

      <DashBoardStatsCard
        title="Players"
        value={stats?.data?.users?.users ?? 0}
        icon={Users}
        description="registered players"
      />

      <DashBoardStatsCard
        title="Vendors"
        value={stats?.data?.users?.vendors ?? 0}
        icon={UserRoundCog}
        description="registered vendors"
      />

      <DashBoardStatsCard
        title="Admins"
        value={stats?.data?.users?.admins ?? 0}
        icon={UserRoundCog}
        description="admin accounts"
      />
    </>
  );
}

export function AdminPaymentStatsCards() {
  const { data: stats } = useAdminMiniStats();

  return (
    <>
      <DashBoardStatsCard
        title="Total Revenue"
        value={`Rs. ${stats?.data?.revenue?.total ?? 0}`}
        icon={CircleDollarSign}
        description="total paid revenue"
      />

      <DashBoardStatsCard
        title="Net Revenue"
        value={`Rs. ${stats?.data?.revenue?.net ?? 0}`}
        icon={CircleDollarSign}
        description="revenue after refunds"
      />

      <DashBoardStatsCard
        title="Refunded Amount"
        value={`Rs. ${stats?.data?.revenue?.refunded ?? 0}`}
        icon={RotateCcw}
        description="total refunded"
      />

      <DashBoardStatsCard
        title="Paid Bookings"
        value={stats?.data?.payments?.paid ?? 0}
        icon={CircleCheck}
        description="successfully paid"
      />

      <DashBoardStatsCard
        title="Refunded Bookings"
        value={stats?.data?.payments?.refunded ?? 0}
        icon={RotateCcw}
        description="refunded bookings"
      />
    </>
  );
}