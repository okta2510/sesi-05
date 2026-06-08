import { useMemo, useState } from 'react';
import { products } from '../data/catalog';
import Footer from '../components/organisms/Footer';
import Header from '../components/organisms/Header';
import Hero from '../components/organisms/Hero';
import ProductSection from '../components/organisms/ProductSection';
import EcommerceTemplate from '../components/templates/EcommerceTemplate';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [availability, setAvailability] = useState('All');

  const categories = ['All', ...new Set(products.map((product) => product.category))];
  const filteredProducts = useMemo(() => {
    const search = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(search);
      const matchesCategory = category === 'All' || product.category === category;
      const matchesAvailability = availability === 'All' || product.status === availability;
      return matchesSearch && matchesCategory && matchesAvailability;
    });
  }, [query, category, availability]);

  return (
    <EcommerceTemplate
      header={<Header />}
      hero={<Hero />}
      productSection={
        <ProductSection
          query={query}
          onQueryChange={setQuery}
          category={category}
          onCategoryChange={setCategory}
          availability={availability}
          onAvailabilityChange={setAvailability}
          categories={categories}
          filteredProducts={filteredProducts}
        />
      }
      footer={<Footer />}
    />
  );
}
