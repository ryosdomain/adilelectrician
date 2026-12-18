import { MapPin, Navigation } from "lucide-react";
import React from "react";

const primary =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-amber px-5 py-2.5 text-sm font-bold text-[#171109] transition hover:bg-[#ffd489]";

const LOCATION = "Malikpur, Faisalabad, Pakistan";
const query = encodeURIComponent(LOCATION);

const LocationMap = () => {
  return (
    <div>
      <div
        id="map"
        className="min-w-0 self-start overflow-hidden rounded-xl border border-white/12 bg-[#191817]"
      >
        <div className="flex items-center gap-3 p-4 sm:px-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#664b2d] bg-[#282018] text-amber">
            <MapPin size={20} />
          </span>
          <div>
            <h3 className="font-display text-xl font-bold tracking-tight">
              Malikpur, Faisalabad
            </h3>
            <p className="text-sm text-muted">Service area map</p>
          </div>
        </div>

        <iframe
          title="Google Maps showing Malikpur, Faisalabad"
          src={`https://maps.google.com/maps?q=${query}&z=14&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[300px] w-full border-y border-white/12 bg-[#242322] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-amber sm:h-[360px]"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
          <p className="text-sm text-muted">
            Directions are to Malikpur, Faisalabad, not a business address.
          </p>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${query}`}
            target="_blank"
            rel="noopener noreferrer"
            className={primary}
          >
            Get Directions
            <Navigation size={17} />
            <span className="sr-only">
              {" "}
              to Malikpur, Faisalabad (opens in a new tab)
            </span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default LocationMap;