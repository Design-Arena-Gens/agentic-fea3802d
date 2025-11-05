'use client';
import Link from 'next/link';
import AddToCartButton from './AddToCartButton';

export default function ProductCard({ product }) {
  return (
    <div className="card">
      <Link href={`/product/${product.slug}`}>
        <img src={product.image} alt={product.title} />
      </Link>
      <div className="card-body">
        <div className="tag">{product.category}</div>
        <div className="card-title">{product.title}</div>
        <div className="card-price">${product.price.toFixed(2)}</div>
        <div className="card-actions">
          <AddToCartButton product={product} />
          <Link className="btn" href={`/product/${product.slug}`}>View</Link>
        </div>
      </div>
    </div>
  );
}
