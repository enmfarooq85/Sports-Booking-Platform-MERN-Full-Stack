import VenueCard from "@/components/venue-card";
import { ButtonLinkComp } from "@/components/button";
import { useAllVenues } from "@/api/queries/all/venues";
import type { Venue } from "@/types/vendor/venue";

export default function VenuesSection() {
  const { data } = useAllVenues({
    page: 1,
    limit: 4,
  });

  return (
    <section className="bg-cream py-20 text-black sm:py-24 lg:py-32">
      <section className="mx-auto max-w-375 px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-5 text-xs font-semibold tracking-[0.25em] text-black/35 uppercase">
              Featured venues
            </p>

            <h2 className="text-[clamp(3rem,6vw,6rem)] leading-[0.85] font-black tracking-[-0.065em] uppercase">
              Find your
              <br />
              <span className="text-black/25">place to play.</span>
            </h2>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data?.data?.map((venue: Venue) => (
            <VenueCard
              key={venue._id}
              _id={venue._id}
              image={venue.images?.[0]?.url ?? ""}
              name={venue.name}
              category={venue.category}
              location={venue.location?.city ?? ""}
              price={venue.pricePerHour ?? 0}
              facilities={venue.facilities ?? []}
              venue={venue}
            />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <ButtonLinkComp to="/venues" className="max-w-xs border-2 text-black">
            View all venues
          </ButtonLinkComp>
        </div>
      </section>
    </section>
  );
}
