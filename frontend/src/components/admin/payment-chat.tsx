import { useAdminMontlhyPaymentStats } from "@/api/queries/admin/dashboard";
import DashboardPaymentBarChart from "@/components/dashboard/payment-chart";

export default function AdminPaymentChart() {
  const { data: adminMonthlyPaymentStats } = useAdminMontlhyPaymentStats();

  return (
    <DashboardPaymentBarChart
      data={adminMonthlyPaymentStats?.data || []}
      periodLabel="12 Months"
      title="Revenue Overview"
      description="Monthly revenue generated from venue bookings."
      footerTitle="Revenue performance"
      footerDescription="Track your platform revenue month by month."
    />
  );
}
