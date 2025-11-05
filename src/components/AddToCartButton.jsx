'use client';
import { useCart } from '../context/CartContext';

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();
  return (
    <button className="btn btn-primary" onClick={() => addToCart(product, 1)}>Add to cart</button>
  );
}
