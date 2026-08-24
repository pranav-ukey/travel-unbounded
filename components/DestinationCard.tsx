import Link from "next/link";

type Destination = {
  name: string;
  country: string;
  image: string;
  description: string;
  price: string;
};

export default function DestinationCard({
  destination,
}: {
  destination: Destination;
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="absolute bottom-4 left-4">
          <p className="text-sm font-medium text-white/80">
            {destination.country}
          </p>
          <h3 className="text-2xl font-bold text-white">{destination.name}</h3>
        </div>
      </div>

      <div className="p-5">
        <p className="min-h-20 text-sm leading-6 text-slate-600">
          {destination.description}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500">Starting from</p>
            <p className="text-lg font-bold text-slate-900">
              {destination.price}
            </p>
          </div>

          <Link
            href="/contact"
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950"
          >
            Enquire
          </Link>
        </div>
      </div>
    </article>
  );
}