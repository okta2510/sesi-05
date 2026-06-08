import Badge from '../atoms/Badge';
import FilterBar from '../molecules/FilterBar';
import ProductCard from '../molecules/ProductCard';

export default function ProductSection({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  availability,
  onAvailabilityChange,
  categories,
  filteredProducts,
}) {
  return (
    <section id="products" className="mb-6">
      <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Catalog</p>
          <h3 className="text-2xl font-bold">Featured products</h3>
        </div>

        <FilterBar
          query={query}
          onQueryChange={onQueryChange}
          category={category}
          onCategoryChange={onCategoryChange}
          availability={availability}
          onAvailabilityChange={onAvailabilityChange}
          categories={categories}
        />
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <Badge tone="emerald">New</Badge>
        <Badge tone="rose">Discount</Badge>
        <Badge tone="amber">Favorite</Badge>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
          No products match your search or filters.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
