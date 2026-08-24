import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DestinationSection from "@/components/DestinationSection";
import {
  indiaDestinations,
  internationalDestinations,
} from "@/data/destinations";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-slate-950">
        <img
          src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=2000&q=85"
          alt="Beautiful travel destination"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-slate-950/65" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-20">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
              Travel Unbounded
            </p>

            <h1 className="text-5xl font-bold leading-tight text-white md:text-7xl">
              India&apos;s Most Trusted{" "}
              <span className="text-amber-400">
                Experiential Travel Experts
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl">
              Discover journeys built around people, culture and unforgettable
              experiences. From Himalayan escapes to African safaris, we create
              trips worth remembering.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-amber-400 px-7 py-3.5 font-bold text-slate-950 transition hover:bg-amber-300"
              >
                Plan Your Trip
              </Link>

              <a
                href="#destinations"
                className="rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white transition hover:bg-white hover:text-slate-950"
              >
                Explore Destinations
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
            Travel differently
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-950 md:text-5xl">
            Journeys built around you
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            The best journeys aren&apos;t sold from a catalogue. They&apos;re
            built around the people taking them. We blend comfort, culture and
            raw nature to create meaningful travel experiences.
          </p>
        </div>
      </section>

      {/* Destinations */}
      <div id="destinations" className="bg-slate-50">
        <DestinationSection
          title="Explore India"
          subtitle="From tropical beaches to dramatic Himalayan landscapes, discover experiences across India."
          destinations={indiaDestinations}
        />

        <DestinationSection
          title="Explore the World"
          subtitle="Go beyond the familiar with carefully crafted international journeys."
          destinations={internationalDestinations}
        />
      </div>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-slate-950 px-8 py-14 text-center md:px-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-400">
            Your next adventure starts here
          </p>

          <h2 className="mt-4 text-3xl font-bold text-white md:text-5xl">
            Tell us where you want to go.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-300">
            Share your travel plans and our travel experts will help create a
            journey tailored to you.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-amber-400 px-8 py-3.5 font-bold text-slate-950 transition hover:bg-amber-300"
          >
            Start Planning
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}