import { useAdminDailyDashboardVenueBookingStats } from "@/api/queries/admin/dashboard";
import DashboardLineChart from "@/components/dashboard/daily-chart";

export default function AdminVenueBookingChart() {
  const { data: adminDailyDashboardVenueBookingStats } =
    useAdminDailyDashboardVenueBookingStats();

  return (
    <DashboardLineChart
      data={adminDailyDashboardVenueBookingStats?.data ?? []}
      series={[
        {
          key: "venues",
          label: "Venues",
        },
        {
          key: "bookings",
          label: "Bookings",
        },
      ]}
      title="Venue/Booking Activity"
      description="Daily venues created and booked on the platform."
      periodLabel="30 Days"
      footerTitle="Tracking venue activity"
      footerDescription="Daily venue creation and booking activity."
    />
  );
}
