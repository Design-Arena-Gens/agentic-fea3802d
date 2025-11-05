'use client';
import Link from 'next/link';
import { useCart } from '../../context/CartContext';
import { useState } from 'react';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);

  const placeOrder = () => {
    clearCart();
    setPlaced(true);
  };

  if (placed) {
    return (
      <div>
        <h1 className="section-title">Thank you!</h1>
        <p className="muted">Your order has been placed successfully.</p>
        <div style={{ marginTop: 16 }}>
          <Link className="btn" href="/">Back to store</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="section-title">Checkout</h1>
      {items.length === 0 ? (
        <div>
          <p className="muted">Your cart is empty.</p>
          <div style={{ marginTop: 12 }}><Link className="btn" href="/">Continue shopping</Link></div>
        </div>
      ) : (
        <div>
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Qty</th>
                <th>Line total</th>
              </tr>
            </thead>
            <tbody>
              {items.map(({ product, quantity }) => (
                <tr key={product.slug}>
                  <td>{product.title}</td>
                  <td>{quantity}</td>
                  <td>${(product.price * quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={2} style={{ textAlign: 'right' }}>Subtotal</td>
                <td>${(subtotal()).toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>
          <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
            <button className="btn btn-success" onClick={placeOrder}>Place order</button>
            <Link className="btn" href="/cart">Back to cart</Link>
          </div>
        </div>
      )}
    </div>
  );
}
