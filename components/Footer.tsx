export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-6 py-10 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-xl font-bold text-white">
            Travel <span className="text-amber-400">Unbounded</span>
          </h3>
          <p className="mt-3 max-w-sm text-sm leading-6">
            Experiential journeys built around people, culture, comfort and
            unforgettable experiences.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white">Explore</h4>
          <div className="mt-3 space-y-2 text-sm">
            <p>India</p>
            <p>International</p>
            <p>Custom Journeys</p>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-white">Contact</h4>
          <div className="mt-3 space-y-2 text-sm">
            <p>Bengaluru, India</p>
            <p>Kochi, India</p>
            <p>Nairobi, Kenya</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-slate-800 pt-6 text-center text-xs">
        © {new Date().getFullYear()} Travel Unbounded. All rights reserved.
      </div>
    </footer>
  );
}