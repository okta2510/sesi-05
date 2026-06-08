import Badge from '../atoms/Badge';
import Button from '../atoms/Button';

function FavoriteButton({ favorite }) {
  return (
    <button
      type="button"
      className={`grid h-11 w-11 place-items-center rounded-full ${
        favorite ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 text-slate-500'
      }`}
      aria-label="Favorite product"
    >
      ♥
    </button>
  );
}

export default function ProductCard({ product }) {
  const statusVariant = {
    available: 'available',
    preorder: 'preorder',
    'out of stock': 'disabled',
  }[product.status];

  const statusLabel = {
    available: 'Add to cart',
    preorder: 'Preorder now',
    'out of stock': 'Out of stock',
  }[product.status];

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className={`h-48 bg-gradient-to-br ${product.color} p-5`}>
        <div className="flex items-start justify-between">
          <div className="flex gap-2">
            {product.isNew && <Badge tone="emerald">New</Badge>}
            {product.discount > 0 && <Badge tone="rose">{product.discount}% off</Badge>}
            {product.favorite && <Badge tone="amber">Favorite</Badge>}
          </div>
          <div className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">
            {product.category}
          </div>
        </div>
        <div className="mt-10 text-white">
          <p className="text-sm opacity-80">Starting at</p>
          <p className="text-3xl font-black">${product.price}</p>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h4 className="text-lg font-bold">{product.name}</h4>
            <p className="text-sm text-slate-500">{product.status}</p>
          </div>
          <FavoriteButton favorite={product.favorite} />
        </div>

        <Button variant={statusVariant} disabled={product.status === 'out of stock'} className="mt-4 w-full">
          {statusLabel}
        </Button>
      </div>
    </article>
  );
}
