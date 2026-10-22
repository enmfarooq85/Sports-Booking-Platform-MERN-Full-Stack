import { ButtonLinkComp } from "@/components/button";
import { sportsCategories } from "@/data/data";

export default function HeroMarquee() {
  return (
    <section className="relative flex flex-col overflow-hidden bg-[#f3f1e9] text-[#111]">
      <style>{`
        @keyframes marqueeLeft {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes marqueeRight {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>

      <MarqueeBand direction="left" outline />
      <div className="flex flex-1 flex-col items-center justify-center px-5 py-16 text-center sm:px-4 sm:py-10">
        <div className="mb-6 flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-black/45 uppercase">
          <span className="bg-lime1 h-1.5 w-1.5 rounded-full" />
          Sports Venue Booking
        </div>
        <h1 className="max-w-3xl text-[clamp(2.75rem,7vw,6rem)] leading-[0.9] font-black tracking-[-0.03em] uppercase">
          Book it.
          <br />
          Play it.
        </h1>

        {/* Description */}
        <p className="mt-7 max-w-md text-base leading-7 text-black/50 sm:text-lg">
          Real courts, real availability, booked in under a minute. No calls, no
          waiting on a front desk.
        </p>

        {/* Actions */}
        <div className="mt-9 flex min-w-sm flex-col items-center gap-3 sm:mt-10 sm:flex-row">
          <ButtonLinkComp
            to="/venues"
            className="rounded-full bg-black text-white"
            iconClassName="bg-lime1 text-black"
          >
            Book Now
          </ButtonLinkComp>

          <ButtonLinkComp to="/venues" className="border-2 border-black">
            Explore Venues
          </ButtonLinkComp>
        </div>

        {/* Trust text */}
        <p className="mt-10 text-[10px] font-semibold tracking-[0.2em] text-black/30 uppercase">
          500+ Venues · Instant Confirmation
        </p>
      </div>

      {/* Bottom ticker */}
      <MarqueeBand direction="right" />
    </section>
  );
}

function MarqueeBand({
  direction,
  outline = false,
}: {
  direction: "left" | "right";
  outline?: boolean;
}) {
  const items = [...sportsCategories, ...sportsCategories, ...sportsCategories];

  return (
    <div className="overflow-hidden border-y border-black/10 py-3.5">
      <div
        className="flex w-max items-center gap-8 whitespace-nowrap"
        style={{
          animation: `${
            direction === "left" ? "marqueeLeft" : "marqueeRight"
          } 28s linear infinite`,
        }}
      >
        {items.map((sport, i) => (
          <div key={`${sport}-${i}`} className="flex items-center gap-8">
            <span
              className={
                outline
                  ? "text-sm font-black tracking-widest text-transparent uppercase [-webkit-text-stroke:1px_rgba(17,17,17,0.35)]"
                  : "text-sm font-black tracking-widest text-black/25 uppercase"
              }
            >
              {sport.title}
            </span>

            <span className="h-1 w-1 rounded-full bg-black/20" />
          </div>
        ))}
      </div>
    </div>
  );
}
