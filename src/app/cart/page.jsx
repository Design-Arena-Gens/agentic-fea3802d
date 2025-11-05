'use client';
import Link from 'next/link';
import { useCart } from '../../context/CartContext';

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const hasItems = items.length > 0;
  return (
    <div>
      <h1 className="section-title">Your cart</h1>
      {!hasItems && (
        <div>
          <p className="muted">Your cart is empty.</p>
          <div style={{ marginTop: 12 }}>
            <Link className="btn" href="/">Continue shopping</Link>
          </div>
        </div>
      )}
      {hasItems && (
        <div>
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map(({ product, quantity }) => (
                <tr key={product.slug}>
                  <td style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <img src={product.image} alt={product.title} style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 8 }} />
                    <div>
                      <div style={{ fontWeight: 700 }}>{product.title}</div>
                      <div className="muted" style={{ fontSize: 12 }}>{product.category}</div>
                    </div>
                  </td>
                  <td>${product.price.toFixed(2)}</td>
                  <td>
                    <div style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                      <button className="btn" onClick={() => updateQuantity(product.slug, Math.max(1, quantity - 1))}>-</button>
                      <div className="tag" style={{ minWidth: 28, textAlign: 'center' }}>{quantity}</div>
                      <button className="btn" onClick={() => updateQuantity(product.slug, quantity + 1)}>+</button>
                    </div>
                  </td>
                  <td>${(product.price * quantity).toFixed(2)}</td>
                  <td>
                    <button className="btn btn-danger" onClick={() => removeFromCart(product.slug)}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3}>
                  <button className="btn" onClick={clearCart}>Clear cart</button>
                </td>
                <td colSpan={2} style={{ textAlign: 'right' }}>
                  Subtotal: ${(subtotal()).toFixed(2)}
                </td>
              </tr>
            </tfoot>
          </table>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
            <Link className="btn" href="/">Continue shopping</Link>
            <Link className="btn btn-primary" href="/checkout">Proceed to checkout</Link>
          </div>
        </div>
      )}
    </div>
  );
}
