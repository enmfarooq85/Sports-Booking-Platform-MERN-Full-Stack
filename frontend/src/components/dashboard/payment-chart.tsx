import { CreditCard, TrendingUp } from "lucide-react";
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

export type RevenueChartData = {
  month: string;
  [key: string]: string | number;
};

type DashboardRevenueBarChartProps = {
  data: RevenueChartData[];

  periodLabel?: string;

  title?: string;
  description?: string;

  dataKey?: string;
  dataLabel?: string;

  footerTitle?: string;
  footerDescription?: string;
};

export default function DashboardPaymentBarChart({
  data,
  periodLabel = "6 Months",

  title = "Payment Overview",
  description = "Monthly revenue generated from bookings.",

  dataKey = "revenue",
  dataLabel = "Revenue",

  footerTitle = "Track your performance",
  footerDescription = "Compare your monthly booking revenue over time.",
}: DashboardRevenueBarChartProps) {
  const chartConfig = {
    [dataKey]: {
      label: dataLabel,
      color: "#c8f451",
    },
  } satisfies ChartConfig;

  return (
    <Card className="overflow-hidden rounded-[28px] border-0 bg-white text-black shadow-[0_8px_30px_rgba(17,17,17,0.06)]">
      {/* Header */}

      <CardHeader className="px-6 py-6 sm:px-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="bg-lime1 flex h-8 w-8 items-center justify-center rounded-full text-black">
                <CreditCard size={15} strokeWidth={1.8} />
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
        <div className="overflow-hidden rounded-2xl bg-white px-3 py-5 sm:px-5">
          <ChartContainer config={chartConfig} className="h-80 w-full">
            <BarChart
              accessibilityLayer
              data={data}
              margin={{
                top: 20,
                right: 12,
                left: 12,
                bottom: 5,
              }}
            >
              <CartesianGrid vertical={false} stroke="rgba(17,17,17,0.08)" />

              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={12}
                tick={{
                  fill: "#111111",
                  opacity: 0.5,
                  fontSize: 11,
                }}
                tickFormatter={(value) => String(value).slice(0, 3)}
              />

              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                tick={{
                  fill: "#111111",
                  opacity: 0.45,
                  fontSize: 11,
                }}
                tickFormatter={(value) => `PKR ${Number(value) / 1000}k`}
              />

              <ChartTooltip
                cursor={{
                  fill: "rgba(17,17,17,0.04)",
                }}
                content={
                  <ChartTooltipContent
                    className="border-black/10 bg-black text-[#f3f4ee]"
                    formatter={(value) => [
                      `PKR ${Number(value).toLocaleString()}`,
                    ]}
                  />
                }
              />

              <Bar
                dataKey={dataKey}
                fill={`var(--color-${dataKey})`}
                radius={[8, 8, 2, 2]}
                maxBarSize={55}
              />
            </BarChart>
          </ChartContainer>
        </div>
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
