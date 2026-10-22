import { useUserMonthlyBookingStats } from "@/api/queries/user/booking";
import DashboardBookingBarChart from "@/components/dashboard/booking-chart";

export default function UserBookingBarChart() {
  const { data: userMonthlyBookingData } = useUserMonthlyBookingStats();

  return (
    <DashboardBookingBarChart
      data={userMonthlyBookingData?.data ?? []}
      periodLabel="6 Months"
    />
  );
}
