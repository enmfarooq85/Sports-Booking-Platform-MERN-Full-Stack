import { useCurrentUser } from "@/api/queries/auth";
import DashboardHeader from "@/components/dashboard/header";

export default function AdminHeader() {
  const { data: userData } = useCurrentUser();

  return (
    <DashboardHeader
      role={userData?.data?.role}
      userName={userData?.data?.name}
    />
  );
}
