import { Card, CardContent } from "@/components/ui/card";
import { sportsCategories } from "@/data/data";

export default function CategoriesSection() {
  return (
    <section className="bg-black py-20 text-white sm:py-24 lg:py-32">
      <div className="mx-auto max-w-375 px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-14 flex flex-col gap-8 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-lime1/70 mb-5 text-xs font-semibold tracking-[0.25em] uppercase">
              Explore sports
            </p>

            <h2 className="max-w-3xl text-[clamp(3rem,6vw,6rem)] leading-[0.85] font-black tracking-[-0.065em] uppercase">
              Find your
              <br />
              <span className="text-lime1/60">game.</span>
            </h2>
          </div>
        </div>

        {/* Categories */}
        <div className="grid gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {sportsCategories?.map((category, index) => {
            const Icon = category.icon;

            return (
              <div className="group cursor-pointer" key={category?.title}>
                <Card className="relative h-full min-h-65 overflow-hidden rounded-none border-0 bg-[#f3f1e9] text-black shadow-none transition-colors duration-300 group-hover:bg-white">
                  <CardContent className="flex h-full flex-col justify-between p-7 sm:p-8">
                    {/* Top */}
                    <div className="flex items-start justify-between">
                      <span className="text-xs font-medium text-black/30">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="group-hover:border-lime1 group-hover:bg-lime1 flex h-11 w-11 items-center justify-center rounded-full border border-black/10 transition-all duration-300 group-hover:text-black">
                        <Icon size={19} strokeWidth={1.8} />
                      </div>
                    </div>

                    {/* Bottom */}
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <h3 className="text-2xl font-black tracking-[-0.03em] uppercase sm:text-3xl">
                          {category.title}
                        </h3>
                      </div>

                      <p className="max-w-xs text-sm leading-6 text-black/45">
                        {category.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
