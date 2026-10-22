import AdminBookingBarChart from "@/components/admin/booking-chart";
import AdminVenueBookingChart from "@/components/admin/booking-vs-venue-chart";
import AdminPaymentChart from "@/components/admin/payment-chat";
import {
  AdminBookingStatsCards,
  AdminPaymentStatsCards,
  AdminUserStatsCards,
  AdminVenueStatsCards,
} from "@/components/admin/stats-cards";
import AdminRegistrationChart from "@/components/admin/user-vs-vendor-chart";

export default function UserHomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 md:gap-6">
          <div className="grid grid-cols-1 gap-4 px-2 *:data-[slot=card]:shadow-xs sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:px-4">
            <AdminBookingStatsCards />
          </div>

          <div className="px-2 lg:px-4">
            <AdminBookingBarChart />
          </div>

          <div className="grid grid-cols-1 gap-4 px-2 *:data-[slot=card]:shadow-xs sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:px-4">
            <AdminPaymentStatsCards />
          </div>

          <div className="px-2 lg:px-4">
            <AdminPaymentChart />
          </div>

          <div className="grid grid-cols-1 gap-4 px-2 *:data-[slot=card]:shadow-xs sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:px-4">
            <AdminVenueStatsCards />
          </div>

          <div className="px-2 lg:px-4">
            <AdminVenueBookingChart />
          </div>

          <div className="grid grid-cols-1 gap-4 px-2 *:data-[slot=card]:shadow-xs sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:px-4">
            <AdminUserStatsCards />
          </div>

          <div className="px-2 lg:px-4">
            <AdminRegistrationChart />
          </div>
        </div>
      </div>
    </div>
  );
}
