import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";

export const metadata = {
  title: "Plan Your Trip | Travel Unbounded",
  description:
    "Submit your travel enquiry and let Travel Unbounded help plan your next journey.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-slate-950 px-6 pb-16 pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-400">
            Plan your journey
          </p>

          <h1 className="mt-4 text-4xl font-bold text-white md:text-6xl">
            Tell us about your trip.
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Share your travel preferences and our travel expert will get in
            touch with you within 24 hours.
          </p>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <BookingForm />
        </div>
      </section>

      <Footer />
    </div>
  );
}