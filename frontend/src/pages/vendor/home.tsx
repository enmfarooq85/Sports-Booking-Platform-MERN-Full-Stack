import {
  VendorBookingStatsCards,
  VendorPaymentStatsCards,
} from "@/components/vendor/stats-cards";
import VendorBookingBarChart from "@/components/vendor/booking-chart";
import VendorPaymentChart from "@/components/vendor/payment-chart";

export default function VendorHomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 md:gap-6">
          <div className="grid grid-cols-1 gap-4 px-2 *:data-[slot=card]:shadow-xs sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:px-4">
            <VendorBookingStatsCards />
          </div>

          <div className="px-2 lg:px-4">
            <VendorBookingBarChart />
          </div>

          <div className="px-2 lg:px-4">
            <VendorPaymentChart />
          </div>

          <div className="grid grid-cols-1 gap-4 px-2 *:data-[slot=card]:shadow-xs sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:px-4">
            <VendorPaymentStatsCards />
          </div>
        </div>
      </div>
    </div>
  );
}
