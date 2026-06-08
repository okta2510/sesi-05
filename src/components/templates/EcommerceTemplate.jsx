export default function EcommerceTemplate({ header, hero, productSection, footer }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {header}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {hero}
        {productSection}
      </main>
      {footer}
    </div>
  );
}
