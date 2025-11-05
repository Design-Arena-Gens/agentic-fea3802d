import Link from 'next/link';
import { products } from '../../../lib/products';
import AddToCartButton from '../../../components/AddToCartButton';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const product = products.find((p) => p.slug === params.slug);
  return {
    title: product ? `${product.title} ? Clothify` : 'Product ? Clothify',
    description: product?.description ?? 'Explore our products at Clothify.'
  };
}

export default function ProductPage({ params }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) {
    return (
      <div>
        <h1 className="section-title">Product not found</h1>
        <Link className="btn" href="/">Back to catalog</Link>
      </div>
    );
  }
  return (
    <div className="product-hero">
      <div>
        <img src={product.image} alt={product.title} />
      </div>
      <div>
        <div className="tag">{product.category}</div>
        <h1 className="section-title" style={{ marginTop: 8 }}>{product.title}</h1>
        <div className="card-price" style={{ fontSize: 24 }}>${product.price.toFixed(2)}</div>
        <p className="muted" style={{ lineHeight: 1.6, marginTop: 8 }}>{product.description}</p>
        <div className="card-actions" style={{ marginTop: 16 }}>
          <AddToCartButton product={product} />
          <Link className="btn" href="/">Continue shopping</Link>
        </div>
      </div>
    </div>
  );
}
