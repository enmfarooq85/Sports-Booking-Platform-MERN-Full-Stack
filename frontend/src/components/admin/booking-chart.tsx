import { useAdminMontlhyBookingStats } from "@/api/queries/admin/dashboard";
import DashboardBookingBarChart from "@/components/dashboard/booking-chart";

export default function AdminBookingBarChart() {
  const { data: userMonthlyBookingData } = useAdminMontlhyBookingStats();

  return (
    <DashboardBookingBarChart
      data={userMonthlyBookingData?.data ?? []}
      title="Booking Status Overview"
      description="Monthly breakdown of bookings by their current status."
      periodLabel="12 Months"
      footerTitle="Monitor booking activity"
      footerDescription="Compare paid, confirmed, cancelled, and other booking statuses month by month."
    />
  );
}
