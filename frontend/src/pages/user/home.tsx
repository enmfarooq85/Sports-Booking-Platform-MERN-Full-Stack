import {
  UserBookingStatsCards,
  UserPaymentStatsCards,
} from "@/components/user/stats-cards";
import UserBookingBarChart from "@/components/user/booking-chart";
import UserSpendingChart from "@/components/user/spending-chart";

export default function UserHomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 md:gap-6">
          <div className="grid grid-cols-1 gap-4 px-2 *:data-[slot=card]:shadow-xs sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:px-4">
            <UserBookingStatsCards />
          </div>

          <div className="px-2 lg:px-4">
            <UserBookingBarChart />
          </div>

          <div className="px-2 lg:px-4">
            <UserSpendingChart />
          </div>

          <div className="grid grid-cols-1 gap-4 px-2 *:data-[slot=card]:shadow-xs sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:px-4">
            <UserPaymentStatsCards />
          </div>
        </div>
      </div>
    </div>
  );
}
