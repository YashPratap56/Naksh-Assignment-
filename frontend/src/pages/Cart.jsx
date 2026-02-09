import React from 'react'
import { useCart, useDispatchCart } from '../context/CartContext'
import formatPrice from '../utils/formatPrice'

export default function Cart() {
  const items = useCart() || []
  const dispatch = useDispatchCart()

  function update(productId, qty) {
    const q = Math.max(1, Number(qty) || 1)
    dispatch({ type: 'UPDATE', productId, quantity: q })
  }

  function remove(productId) {
    dispatch({ type: 'REMOVE', productId })
  }

  const total = items.reduce((s, i) => s + i.quantity * (i.price || 0), 0)

  return (
    <div>
      <h2>Your Cart</h2>
      {items.length === 0 && <p>Your cart is empty.</p>}

      {items.map((it) => (
        <div className="cart-item" key={it.productId}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            {it.image && <img src={it.image} alt={it.name} style={{ width: 72, height: 56, objectFit: 'cover', borderRadius: 6 }} />}
            <div className="cart-item-info">
              <strong>{it.name || it.productId}</strong>
              <div className="muted">{formatPrice(it.price)}</div>
            </div>
          </div>

          <div className="cart-item-actions">
            <input type="number" min="1" value={it.quantity} onChange={(e) => update(it.productId, e.target.value)} />
            <button className="btn small" onClick={() => remove(it.productId)}>Remove</button>
          </div>
        </div>
      ))}

      <div className="cart-total">Total: {formatPrice(total)}</div>

      <div style={{ marginTop: 12, display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <button className="btn" onClick={() => dispatch({ type: 'CLEAR' })} disabled={items.length === 0}>Clear</button>
        <button className="btn" onClick={() => alert('Checkout flow not implemented in starter')} disabled={items.length === 0}>Checkout</button>
      </div>
    </div>
  )
}
