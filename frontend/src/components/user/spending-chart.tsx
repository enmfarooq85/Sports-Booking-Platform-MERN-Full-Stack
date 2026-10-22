import { useUserMonthlySpendingsStats } from "@/api/queries/user/booking";
import DashboardPaymentBarChart from "@/components/dashboard/payment-chart";

export default function UserSpendingChart() {
  const { data: userMonthlySpendingStats } = useUserMonthlySpendingsStats();

  return (
    <DashboardPaymentBarChart
      data={userMonthlySpendingStats?.data || []}
      periodLabel="6 Months"
      title="Your Spendings"
      description="Track how much you've spent on bookings over the last 6 months."
      footerDescription="Total spent on venue bookings"
    />
  );
}
