import { platfromSteps } from "@/data/data";

export default function HowItWorks() {
  return (
    <section className="bg-black py-20 text-white sm:py-24 lg:py-32">
      <div className="mx-auto max-w-375 px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="mb-5 flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-white/35 uppercase">
            <span className="bg-lime1 h-1.5 w-1.5 rounded-full" />
            How it works
          </p>

          <h2 className="text-[clamp(3rem,6vw,6rem)] leading-[0.85] font-black tracking-[-0.065em] uppercase">
            From search
            <br />
            <span className="text-lime1/60">to game.</span>
          </h2>

          <p className="mt-7 max-w-md text-sm leading-6 text-white/45 sm:text-base">
            Finding and booking your next game is simple. No calls, no waiting,
            no hassle.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-16 border-t border-white/10 lg:mt-24">
          <div className="grid lg:grid-cols-3">
            {platfromSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="group relative border-b border-white/10 py-10 last:border-r-0 lg:border-r lg:border-b-0 lg:px-10 lg:py-12 first:lg:pl-0 last:lg:pr-0"
                >
                  {/* Top */}
                  <div className="flex items-center justify-between">
                    <span className="text-lime1/60 text-sm font-medium">
                      {step.number}
                    </span>

                    <div className="group-hover:border-lime1/30 group-hover:bg-lime1/10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition-all duration-300">
                      <Icon
                        size={20}
                        strokeWidth={1.5}
                        className="group-hover:text-lime1 text-white/40 transition-colors duration-300"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="mt-20">
                    <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                      {step.title}
                    </h3>

                    <p className="mt-4 max-w-xs text-sm leading-6 text-white/40">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
