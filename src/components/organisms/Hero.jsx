export default function Hero() {
  return (
    <section id="home" className="mb-10 grid gap-6 rounded-3xl bg-slate-900 p-8 text-white lg:grid-cols-[1.4fr_1fr] lg:items-center">
      <div>
        <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-sm font-medium">
          Fresh picks for your store
        </span>
        <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
          Simple product cards with search and filters.
        </h2>
        <p className="mt-4 max-w-xl text-slate-300">
          Browse a clean ecommerce layout with status buttons, badges, and a responsive Tailwind UI.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white/10 p-4">
          <p className="text-sm text-slate-300">Available</p>
          <p className="mt-2 text-3xl font-bold">24</p>
        </div>
        <div className="rounded-2xl bg-white/10 p-4">
          <p className="text-sm text-slate-300">New arrivals</p>
          <p className="mt-2 text-3xl font-bold">12</p>
        </div>
      </div>
    </section>
  );
}
