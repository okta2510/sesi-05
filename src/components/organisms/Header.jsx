import Button from '../atoms/Button';
import { navItems } from '../../data/catalog';

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Simple Shop</p>
          <h1 className="text-xl font-bold">React Ecommerce</h1>
        </div>

        <nav className="hidden gap-6 md:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-slate-600 hover:text-slate-900">
              {item}
            </a>
          ))}
        </nav>

        <Button>Cart</Button>
      </div>
    </header>
  );
}
