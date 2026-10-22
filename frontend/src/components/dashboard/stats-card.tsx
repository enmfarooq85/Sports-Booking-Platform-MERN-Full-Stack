import { Card, CardContent } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

export default function DashBoardStatsCard({
  title,
  value,
  icon: Icon,
  description,
}: {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
}) {
  return (
    <Card className="rounded-[26px] bg-white text-black shadow-sm">
      <CardContent className="p-6 sm:p-7">
        <div className="flex items-center gap-4">
          <div className="bg-lime flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-black">
            <Icon size={21} strokeWidth={1.8} />
          </div>

          {/* Title */}
          <div className="min-w-0">
            <p className="text-sm font-bold tracking-[-0.01em] text-black">
              {title}
            </p>

            {description && (
              <p className="mt-1 text-xs text-black/35">{description}</p>
            )}
          </div>
        </div>

        {/* Value */}
        <div className="mt-10">
          <h3 className="text-[3.25rem] leading-none font-black tracking-[-0.065em] text-black sm:text-[3.75rem]">
            {value}
          </h3>
        </div>
      </CardContent>
    </Card>
  );
}
