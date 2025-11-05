'use client';
import Link from 'next/link';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { count } = useCart();
  return (
    <header>
      <nav className="nav">
        <Link className="brand" href="/"><span>Cloth</span>ify</Link>
        <div className="nav-links">
          <Link className="btn" href="/">Shop</Link>
          <Link className="btn" href="/cart">Cart ({count()})</Link>
        </div>
      </nav>
    </header>
  );
}
