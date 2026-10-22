import { useVendorMonthlyBookingStats } from "@/api/queries/vendor/booking";
import DashboardBookingBarChart from "@/components/dashboard/booking-chart";

export default function VendorBookingBarChart() {
  const { data: vendorMonthlyBookingData } = useVendorMonthlyBookingStats();

  return (
    <DashboardBookingBarChart
      data={vendorMonthlyBookingData?.data ?? []}
      periodLabel="6 Months"
    />
  );
}
