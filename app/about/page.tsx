import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About Travel Unbounded",
  description:
    "Learn about Travel Unbounded and our approach to creating experiential journeys.",
};

const offices = [
  {
    city: "Bengaluru",
    title: "Headquarters",
    address: "541, 7th Main Rd, HAL 2nd Stage",
    area: "Indiranagar, Bengaluru – 560008, India",
  },
  {
    city: "Kochi",
    title: "Kerala Office",
    address: "LR Towers, S Janatha Road",
    area: "Palavivatton, Kochi – 682025, India",
  },
  {
    city: "Nairobi",
    title: "Kenya Office",
    address: "Westpark Towers, Muthithi Road",
    area: "Nairobi, P.O. Box 6950, Postal Code 00100, Kenya",
  },
];

const values = [
  {
    title: "Personally Vetted",
    description:
      "Every destination, resort and activity we recommend is carefully experienced and evaluated by our team.",
  },
  {
    title: "Local Expertise",
    description:
      "Our connections with local guides help you experience destinations beyond the usual tourist trail.",
  },
  {
    title: "Custom Itineraries",
    description:
      "We design journeys around your interests, travel style and expectations instead of offering one-size-fits-all packages.",
  },
  {
    title: "24x7 Support",
    description:
      "From planning to travelling, our team remains available to help make your journey comfortable and stress-free.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="bg-slate-950 px-6 pb-20 pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-400">
            About us
          </p>

          <h1 className="mt-4 max-w-4xl text-5xl font-bold leading-tight text-white md:text-6xl">
            We believe the best journeys are{" "}
            <span className="text-amber-400">built around people.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Travel Unbounded creates meaningful experiences that bring together
            comfort, culture and raw nature.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
              Our story
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-950 md:text-4xl">
              India&apos;s Most Trusted Experiential Travel Experts
            </h2>

            <div className="mt-6 space-y-5 text-slate-600 leading-8">
              <p>
                Travel Unbounded was born from a simple belief — that the best
                journeys aren&apos;t sold from a catalogue. They&apos;re built
                around the people taking them.
              </p>

              <p>
                Headquartered in Bengaluru with offices in Kerala and Nairobi,
                we design trips that blend comfort, culture, and raw nature.
                Every destination, resort, and activity we recommend has been
                personally experienced by our team.
              </p>

              <p>
                From spotting the Big Five at dawn in the Masai Mara to
                cruising Ha Long Bay at sunset — we go where real stories are
                written, and we bring you along.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85"
              alt="Travel experience"
              className="h-[450px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
              Why choose us
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950 md:text-4xl">
              Travel with confidence
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 font-bold text-amber-700">
                  {index + 1}
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-950">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
            Find us
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-950 md:text-4xl">
            Our locations
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {offices.map((office) => (
              <div
                key={office.city}
                className="rounded-2xl border border-slate-200 p-7"
              >
                <h3 className="text-2xl font-bold text-slate-950">
                  {office.city}
                </h3>

                <p className="mt-1 font-medium text-amber-600">
                  {office.title}
                </p>

                <p className="mt-5 text-sm leading-7 text-slate-600">
                  {office.address}
                  <br />
                  {office.area}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-amber-400 px-8 py-14 text-center">
          <h2 className="text-3xl font-bold text-slate-950 md:text-4xl">
            Ready to plan your next journey?
          </h2>

          <Link
            href="/contact"
            className="mt-7 inline-block rounded-full bg-slate-950 px-7 py-3.5 font-semibold text-white transition hover:bg-slate-800"
          >
            Plan Your Trip
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}