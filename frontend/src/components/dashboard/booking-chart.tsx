import { CalendarCheck, TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export type BookingChartData = {
  month: string;
  [key: string]: string | number;
};

const chartConfig = {
  confirmed: {
    label: "Confirmed",
    color: "#c8f451",
  },
  pending: {
    label: "Pending",
    color: "#f59e0b",
  },
  cancelled: {
    label: "Cancelled",
    color: "#f87171",
  },
  rejected: {
    label: "Rejected",
    color: "#a78bfa",
  },
} satisfies ChartConfig;

const chartKeys = Object.keys(chartConfig);

type DashboardBookingBarChartProps = {
  data: BookingChartData[];
  title?: string;
  description?: string;
  periodLabel?: string;
  xAxisKey?: string;
  footerTitle?: string;
  footerDescription?: string;
};

export default function DashboardBookingBarChart({
  data,
  title = "Booking Overview",
  description = "Monthly booking activity by status.",
  periodLabel = "6 Months",
  xAxisKey = "month",
  footerTitle = "Track your booking performance",
  footerDescription = "Compare booking activity by status.",
}: DashboardBookingBarChartProps) {
  return (
    <Card className="overflow-hidden rounded-[28px] border-0 bg-white text-black shadow-[0_8px_30px_rgba(17,17,17,0.06)]">
      {/* Header */}

      <CardHeader className="px-6 py-6 sm:px-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="bg-lime1 flex h-8 w-8 items-center justify-center rounded-full text-black">
                <CalendarCheck size={15} strokeWidth={1.8} />
              </div>

              <span className="text-[10px] font-bold tracking-[0.2em] text-black/40 uppercase">
                Analytics
              </span>
            </div>

            <CardTitle className="mt-4 text-2xl font-black tracking-[-0.04em] text-black">
              {title}
            </CardTitle>

            <CardDescription className="mt-2 text-sm leading-6 text-black/40">
              {description}
            </CardDescription>
          </div>

          {periodLabel && (
            <span className="hidden rounded-full bg-black px-3 py-1.5 text-[10px] font-bold tracking-wider text-[#c8f451] uppercase sm:inline-flex">
              {periodLabel}
            </span>
          )}
        </div>
      </CardHeader>

      {/* Chart */}

      <CardContent className="px-4 pb-6 sm:px-7">
        <ChartContainer config={chartConfig} className="h-80 w-full">
          <BarChart
            accessibilityLayer
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: -15,
              bottom: 10,
            }}
            barGap={4}
          >
            <CartesianGrid vertical={false} stroke="rgba(17,17,17,0.07)" />

            <XAxis
              dataKey={xAxisKey}
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              tick={{
                fill: "#111111",
                opacity: 0.4,
                fontSize: 11,
              }}
              tickFormatter={(value) => String(value).slice(0, 3)}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tick={{
                fill: "#111111",
                opacity: 0.3,
                fontSize: 10,
              }}
            />

            <ChartTooltip
              cursor={{
                fill: "rgba(17,17,17,0.04)",
              }}
              content={
                <ChartTooltipContent
                  indicator="dot"
                  className="border-black/10 bg-black text-white shadow-xl"
                />
              }
            />

            {chartKeys.map((key) => (
              <Bar
                key={key}
                dataKey={key}
                fill={`var(--color-${key})`}
                radius={[6, 6, 0, 0]}
                maxBarSize={22}
              />
            ))}
          </BarChart>
        </ChartContainer>
      </CardContent>

      {/* Footer */}

      <CardFooter className="border-t border-black/10 px-6 py-5 sm:px-7">
        <div className="flex w-full items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp size={15} className="text-black" />

              <span className="text-sm font-semibold text-black">
                {footerTitle}
              </span>
            </div>

            <p className="mt-1 text-xs text-black/35">{footerDescription}</p>
          </div>

          <div className="bg-lime1 hidden h-9 w-9 items-center justify-center rounded-full text-black sm:flex">
            <TrendingUp size={15} />
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
