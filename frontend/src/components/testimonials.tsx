import { testimonials } from "@/data/data";
import { Star } from "lucide-react";

export default function TestimonialsSection() {
  const featured = testimonials[0];

  return (
    <section className="bg-[#f3f1e9] py-20 text-black sm:py-24 lg:py-32">
      <div className="mx-auto max-w-375 px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-5 flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-black/30 uppercase">
              <span className="bg-lime1 h-1.5 w-1.5 rounded-full" />
              Player stories
            </p>

            <h2 className="text-[clamp(3rem,6vw,6rem)] leading-[0.85] font-black tracking-[-0.065em] uppercase">
              People who
              <br />
              <span className="text-black/25">play with us.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-black/40 sm:text-base">
            Real players. Real games. A simpler way to find and book your next
            venue.
          </p>
        </div>

        {/* Featured Testimonial */}
        <div className="mt-16 border-y border-black/10 py-12 sm:py-16 lg:mt-20 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_280px] lg:gap-20">
            {/* Quote */}
            <div>
              {/* Stars */}
              <div className="mb-8 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={15}
                    fill="currentColor"
                    className="text-lime1"
                  />
                ))}
              </div>

              <blockquote className="max-w-5xl text-[clamp(1.8rem,3.5vw,3.5rem)] leading-[1.15] font-medium tracking-[-0.025em]">
                “{featured.quote}”
              </blockquote>

              {/* Person */}
              <div className="mt-10 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-sm font-bold text-white">
                  {featured.name.charAt(0)}
                </div>

                <div>
                  <p className="text-sm font-semibold">{featured.name}</p>

                  <p className="mt-1 text-xs text-black/35">
                    {featured.role} · {featured.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Rating */}
            <div className="lg:flex lg:justify-end">
              <div>
                <p className="text-6xl font-black tracking-tight">
                  4.9<span className="text-lime1">.</span>
                </p>

                <div className="mt-2 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      size={13}
                      fill="currentColor"
                      className="text-lime1"
                    />
                  ))}
                </div>

                <p className="mt-3 text-xs text-black/30">
                  Average player rating
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Other testimonials */}
        <div className="grid border-b border-black/10 md:grid-cols-2">
          {testimonials.slice(1).map((item, index) => (
            <div
              key={item.name}
              className={`py-10 lg:py-12 ${
                index === 0
                  ? "md:border-r md:border-black/10 md:pr-10"
                  : "md:pl-10"
              }`}
            >
              <p className="max-w-xl text-base leading-7 text-black/55">
                “{item.quote}”
              </p>

              <div className="mt-7">
                <p className="text-sm font-semibold">{item.name}</p>

                <p className="mt-1 text-xs text-black/30">
                  {item.role} · {item.location}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-y-10 pt-12 sm:grid-cols-4">
          {[
            ["10K+", "Bookings"],
            ["150+", "Venues"],
            ["4.9", "Average rating"],
            ["98%", "Happy players"],
          ].map(([value, label]) => (
            <div key={label}>
              <p className="text-3xl font-black tracking-tight sm:text-4xl">
                {value}
              </p>

              <p className="mt-2 text-xs tracking-wider text-black/30 uppercase">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
