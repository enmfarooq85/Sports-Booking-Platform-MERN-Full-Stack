import { useCurrentUser } from "@/api/queries/auth";
import DashboardHeader from "@/components/dashboard/header";

export default function VendorHeader() {
  const { data: vendorData } = useCurrentUser();

  return (
    <DashboardHeader
      role={vendorData?.data?.role}
      userName={vendorData?.data?.name}
    />
  );
}
