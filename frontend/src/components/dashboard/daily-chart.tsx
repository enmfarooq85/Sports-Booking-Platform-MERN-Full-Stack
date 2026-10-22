import * as React from "react";
import { TrendingUp } from "lucide-react";
import { CartesianGrid, Line, LineChart, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export type DashboardLineChartData = {
  date: string;
  [key: string]: string | number;
};

export type DashboardLineChartSeries = {
  key: string;
  label: string;
  description?: string;
};

interface DashboardLineChartProps {
  data: DashboardLineChartData[];

  series: DashboardLineChartSeries[];

  title?: string;
  description?: string;
  periodLabel?: string;

  footerTitle?: string;
  footerDescription?: string;

  height?: string;
}

export default function DashboardLineChart({
  data,
  series,

  title = "Activity Overview",
  description = "Daily activity for the selected period.",
  periodLabel = "30 Days",

  footerTitle = "Track your performance",
  footerDescription = "Compare your daily activity over time.",

  height = "h-80",
}: DashboardLineChartProps) {
  const [activeChart, setActiveChart] = React.useState(series[0]?.key ?? "");

  const chartConfig = React.useMemo(() => {
    return series.reduce((config, item, index) => {
      config[item.key] = {
        label: item.label,
        color: index === 0 ? "#c8f451" : "#111111",
      };

      return config;
    }, {} as ChartConfig);
  }, [series]);

  const totals = React.useMemo(() => {
    return series.reduce(
      (result, item) => {
        result[item.key] = data.reduce(
          (total, current) => total + Number(current[item.key] ?? 0),
          0
        );

        return result;
      },
      {} as Record<string, number>
    );
  }, [data, series]);

  React.useEffect(() => {
    if (!series.some((item) => item.key === activeChart)) {
      setActiveChart(series[0]?.key ?? "");
    }
  }, [series, activeChart]);

  return (
    <Card className="overflow-hidden rounded-[28px] border-0 bg-white text-black shadow-[0_8px_30px_rgba(17,17,17,0.06)]">
      {/* Header */}
      <CardHeader className="flex flex-col items-stretch border-b border-black/10 p-0 sm:flex-row">
        {/* Title */}
        <div className="flex flex-1 flex-col justify-center px-6 py-6 sm:px-7">
          <div className="flex items-center gap-2">
            <div className="bg-lime1 flex h-8 w-8 items-center justify-center rounded-full text-black">
              <TrendingUp size={15} strokeWidth={1.8} />
            </div>

            <span className="text-[10px] font-bold tracking-[0.2em] text-black/40 uppercase">
              Analytics
            </span>
          </div>

          <div className="mt-4 flex items-start justify-between gap-4">
            <div>
              <CardTitle className="text-2xl font-black tracking-[-0.04em] text-black">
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
        </div>

        {/* Interactive Stats */}
        <div className="flex overflow-x-auto">
          {series.map((item, index) => {
            const isActive = activeChart === item.key;

            return (
              <button
                key={item.key}
                type="button"
                data-active={isActive}
                onClick={() => setActiveChart(item.key)}
                className={`flex min-w-[120px] flex-1 flex-col justify-center gap-1 border-t border-black/10 px-6 py-4 text-left transition-colors duration-200 sm:min-w-[140px] sm:border-t-0 sm:border-l sm:px-8 sm:py-6 ${
                  isActive ? "bg-lime1/20" : "bg-white hover:bg-[#f3f1e9]"
                } `}
              >
                <span className="text-xs font-medium text-black/40">
                  {item.label}
                </span>

                <span className="text-lg leading-none font-black tracking-tight sm:text-3xl">
                  {totals[item.key]?.toLocaleString() ?? "0"}
                </span>

                <span
                  className={`mt-1 h-1 w-8 rounded-full ${
                    index === 0 ? "bg-lime1" : "bg-black/20"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </CardHeader>

      {/* Chart */}
      <CardContent className="px-4 pb-6 sm:px-7">
        <div className="overflow-hidden rounded-2xl bg-white px-3 py-5 sm:px-5">
          <ChartContainer
            config={chartConfig}
            className={`aspect-auto ${height} w-full`}
          >
            <LineChart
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
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={12}
                minTickGap={32}
                tick={{
                  fill: "#111111",
                  opacity: 0.5,
                  fontSize: 11,
                }}
                tickFormatter={(value) => {
                  const date = new Date(value);

                  return date.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  });
                }}
              />

              <ChartTooltip
                cursor={{
                  stroke: "rgba(17,17,17,0.15)",
                  strokeWidth: 1,
                }}
                content={
                  <ChartTooltipContent
                    className="w-[160px] border-black/10 bg-black text-[#f3f4ee]"
                    labelFormatter={(value) => {
                      return new Date(value).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      });
                    }}
                  />
                }
              />

              {activeChart && (
                <Line
                  dataKey={activeChart}
                  type="monotone"
                  stroke={`var(--color-${activeChart})`}
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{
                    r: 5,
                    fill: "#c8f451",
                    stroke: "#111111",
                    strokeWidth: 2,
                  }}
                />
              )}
            </LineChart>
          </ChartContainer>
        </div>
      </CardContent>

      {/* Footer */}
      <div className="border-t border-black/10 px-6 py-5 sm:px-7">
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
      </div>
    </Card>
  );
}
