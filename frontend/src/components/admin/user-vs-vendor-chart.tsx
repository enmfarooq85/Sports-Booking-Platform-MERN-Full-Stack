import { useAdminDailyDashboardRegisterationStats } from "@/api/queries/admin/dashboard";
import DashboardLineChart from "@/components/dashboard/daily-chart";

export default function AdminRegistrationChart() {
  const { data: adminDailyDashboardRegisterationStats } =
    useAdminDailyDashboardRegisterationStats();

  return (
    <DashboardLineChart
      data={adminDailyDashboardRegisterationStats?.data ?? []}
      series={[
        {
          key: "users",
          label: "Users",
        },
        {
          key: "vendors",
          label: "Vendors",
        },
      ]}
      title="Registration Overview"
      description="Daily user and vendor registrations."
      periodLabel="30 Days"
      footerTitle="Growing your platform"
      footerDescription="Daily registrations for users and vendors."
    />
  );
}
