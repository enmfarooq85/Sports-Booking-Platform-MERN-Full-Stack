import { useVendorMonthlyPaymentStats } from "@/api/queries/vendor/booking";
import DashboardPaymentBarChart from "@/components/dashboard/payment-chart";

export default function VendorPaymentChart() {
  const { data: vendorMonthlyPaymentStats } = useVendorMonthlyPaymentStats();

  return (
    <DashboardPaymentBarChart
      data={vendorMonthlyPaymentStats?.data ?? []}
      periodLabel="6 Months"
    />
  );
}
