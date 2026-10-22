import {
  CalendarCheck,
  CalendarDays,
  Clock3,
  CircleCheck,
  CircleX,
  CreditCard,
  DollarSign,
  RotateCcw,
  XCircle,
} from "lucide-react";

import { useVendorBookingMiniStats } from "@/api/queries/vendor/booking";
import DashBoardStatsCard from "@/components/dashboard/stats-card";

export function VendorBookingStatsCards() {
  const { data: stats } = useVendorBookingMiniStats();

  return (
    <>
      <DashBoardStatsCard
        title="Total Bookings"
        value={stats?.data?.totalBookings ?? 0}
        icon={CalendarDays}
        description="all bookings"
      />
      <DashBoardStatsCard
        title="Confirmed Bookings"
        value={stats?.data?.confirmedBookings ?? 0}
        icon={CircleCheck}
        description="confirmed"
      />
      <DashBoardStatsCard
        title="Cancelled Bookings"
        value={stats?.data?.cancelledBookings ?? 0}
        icon={CircleX}
        description="cancelled"
      />
      <DashBoardStatsCard
        title="Rejected Bookings"
        value={stats?.data?.rejectedBookings ?? 0}
        icon={XCircle}
        description="rejected"
      />
      <DashBoardStatsCard
        title="Today's Bookings"
        value={stats?.data?.todayBookings ?? 0}
        icon={CalendarDays}
        description="bookings today"
      />
      <DashBoardStatsCard
        title="Upcoming Bookings"
        value={stats?.data?.upcomingBookings ?? 0}
        icon={CalendarCheck}
        description="upcoming"
      />
    </>
  );
}

export function VendorPaymentStatsCards() {
  const { data: stats } = useVendorBookingMiniStats();
  return (
    <>
      <DashBoardStatsCard
        title="Total Revenue"
        value={`Rs ${stats?.data?.totalRevenue ?? 0}`}
        icon={DollarSign}
        description="paid revenue"
      />
      <DashBoardStatsCard
        title="Pending Payments"
        value={`Rs ${stats?.data?.pendingPaymentAmount ?? 0}`}
        icon={Clock3}
        description={`${stats?.pendingPaymentBookings ?? 0} pending`}
      />
      <DashBoardStatsCard
        title="Today's Revenue"
        value={`Rs ${stats?.data?.todayRevenue ?? 0}`}
        icon={CreditCard}
        description="today"
      />
      <DashBoardStatsCard
        title="Refunded Amount"
        value={`Rs ${stats?.data?.refundedAmount ?? 0}`}
        icon={RotateCcw}
        description="refunded"
      />
    </>
  );
}
