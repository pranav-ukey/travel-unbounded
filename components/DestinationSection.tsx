import DestinationCard from "./DestinationCard";

type Destination = {
  id: number;
  name: string;
  country: string;
  category: string;
  image: string;
  description: string;
  price: string;
};

export default function DestinationSection({
  title,
  subtitle,
  destinations,
}: {
  title: string;
  subtitle: string;
  destinations: Destination[];
}) {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
            Explore
          </p>
          <h2 className="text-3xl font-bold text-slate-950 md:text-4xl">
            {title}
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">{subtitle}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </div>
      </div>
    </section>
  );
}