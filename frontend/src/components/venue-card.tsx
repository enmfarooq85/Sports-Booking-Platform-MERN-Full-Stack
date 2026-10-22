import { MapPin } from "lucide-react";

import { Card } from "@/components/ui/card";
import type { Venue } from "@/types/vendor/venue";
import { ButtonLinkComp } from "./button";

export default function VenueCard({
  _id,
  image,
  name,
  category,
  location,
  price,
  facilities,
  venue,
}: {
  _id: string | number;
  image: string;
  name: string;
  category: string;
  location: string;
  price: number;
  facilities: string[];
  venue: Venue;
}) {
  return (
    <Card className="group overflow-hidden rounded-[22px] bg-white">
      <div className="relative aspect-[1.35] overflow-hidden">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />

        <span className="bg-lime1 absolute top-4 left-4 rounded-full px-3 py-1.5 text-[9px] font-bold tracking-[0.15em] text-black uppercase">
          {category}
        </span>
      </div>
      <div className="p-5">
        <h1>{name}</h1>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="text-black1 mt-2 flex items-center gap-1.5 text-xs">
              <MapPin size={13} />
              {location}, Pakistan
            </div>
          </div>

          <div className="shrink-0 text-right">
            <p className="text-sm font-black">Rs {price.toLocaleString()}</p>
            <p className="text-black1 mt-0.5">/ hour</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {facilities.slice(0, 3).map((facility) => (
            <span
              key={facility}
              className="bg-cream rounded-md px-2.5 py-1.5 text-[10px] font-medium text-black/50"
            >
              {facility}
            </span>
          ))}
        </div>
        <div className="mt-4">
          <ButtonLinkComp
            to={`/venues/${_id}`}
            state={{ venue }}
            className="bg-black text-white"
            iconClassName="bg-lime1 text-black"
          >
            View venue
          </ButtonLinkComp>
        </div>
      </div>
    </Card>
  );
}
