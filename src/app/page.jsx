import ProductCard from '../components/ProductCard';
import { products } from '../lib/products';

export const dynamic = 'force-static';

export default function HomePage() {
  return (
    <div>
      <h1 className="section-title">Fresh arrivals</h1>
      <p className="muted">Curated apparel and accessories to elevate your wardrobe.</p>
      <div className="grid" style={{ marginTop: 18 }}>
        {products.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </div>
  );
}
