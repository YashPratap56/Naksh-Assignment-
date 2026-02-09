import React, { useState } from 'react'
import { useCart, useDispatchCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import formatPrice from '../utils/formatPrice'

export default function CartDrawer({ open, onClose, onGoToCart }) {
  const { items, subtotal, shipping, discount, tax, total, count, coupon } = useCart()
  const dispatch = useDispatchCart()
  const { addToast } = useToast()
  const [couponCode, setCouponCode] = useState('')
  const [applying, setApplying] = useState(false)

  function updateQty(productId, delta) {
    const item = items.find(i => i.productId === productId)
    if (!item) return
    const next = item.quantity + delta
    if (next < 1) {
      dispatch({ type: 'REMOVE', productId })
      addToast('Item removed', 'info')
    } else {
      dispatch({ type: 'UPDATE', productId, quantity: next })
    }
  }

  function remove(productId, name) {
    dispatch({ type: 'REMOVE', productId })
    addToast(`${name} removed from cart`, 'info')
  }

  async function applyCoupon() {
    if (!couponCode.trim()) return
    setApplying(true)
    try {
      const res = await fetch('/coupon/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode, subtotal })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      dispatch({ type: 'SET_COUPON', coupon: data })
      addToast(`Coupon applied! You save ${formatPrice(data.discount)}`, 'success')
      setCouponCode('')
    } catch (err) {
      addToast(err.message || 'Invalid coupon', 'error')
    }
    setApplying(false)
  }

  const shippingProgress = Math.min(100, (subtotal / 999) * 100)

  if (!open) return null

  return (
    <>
      <div className="cart-drawer-overlay" onClick={onClose} />
      <div className={`cart-drawer ${open ? 'open' : ''}`}>
        <div className="cart-drawer-header">
          <h3>Your Cart ({count})</h3>
          <button className="btn icon" onClick={onClose}>✕</button>
        </div>

        {items.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '3rem', marginBottom: 12 }}>🛒</div>
            <p>Your cart is empty</p>
            <button className="btn" onClick={onClose} style={{ marginTop: 12 }}>Continue Shopping</button>
          </div>
        ) : (
          <>
            <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px' }}>
              {subtotal < 999 && (
                <div style={{ padding: '12px 0' }}>
                  <div style={{ fontSize: '0.85rem', marginBottom: 6 }}>
                    Add {formatPrice(999 - subtotal)} more for free shipping
                  </div>
                  <div className="shipping-bar">
                    <div className="shipping-bar-fill" style={{ width: `${shippingProgress}%` }} />
                  </div>
                </div>
              )}
              {subtotal >= 999 && (
                <div className="free-badge" style={{ padding: '8px 0' }}>✓ Free shipping applied</div>
              )}

              {items.map(it => (
                <div className="cart-item" key={it.productId}>
                  <img className="cart-item-image" src={it.image} alt={it.name} onError={(e) => { e.target.onerror = null; e.target.src = '/placeholder.svg' }} />
                  <div className="cart-item-info">
                    <strong>{it.name}</strong>
                    <div style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{formatPrice(it.price)}</div>
                  </div>
                  <div className="cart-item-actions">
                    <div className="quantity-stepper">
                      <button onClick={() => updateQty(it.productId, -1)}>−</button>
                      <span>{it.quantity}</span>
                      <button onClick={() => updateQty(it.productId, 1)}>+</button>
                    </div>
                    <button className="btn icon" onClick={() => remove(it.productId, it.name)} title="Remove">🗑</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              {!coupon && (
                <div className="coupon-input">
                  <input placeholder="Coupon code" value={couponCode} onChange={e => setCouponCode(e.target.value)} onKeyDown={e => e.key === 'Enter' && applyCoupon()} />
                  <button className="btn small" onClick={applyCoupon} disabled={applying}>
                    {applying ? '...' : 'Apply'}
                  </button>
                </div>
              )}
              {coupon && (
                <div className="summary-row">
                  <span>Coupon: {coupon.code}</span>
                  <button className="btn small outline" onClick={() => dispatch({ type: 'REMOVE_COUPON' })}>Remove</button>
                </div>
              )}

              <div className="divider" />
              <div className="summary-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              {discount > 0 && <div className="summary-row" style={{ color: '#059669' }}><span>Discount</span><span>−{formatPrice(discount)}</span></div>}
              <div className="summary-row"><span>GST (18%)</span><span>{formatPrice(tax)}</span></div>
              <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
              <div className="divider" />
              <div className="summary-row" style={{ fontWeight: 700, fontSize: '1.1rem' }}><span>Total</span><span>{formatPrice(total)}</span></div>

              <button className="btn" style={{ width: '100%', marginTop: 12 }} onClick={() => { onGoToCart(); onClose() }}>
                View Full Cart
              </button>
            </div>
          </>
        )}
      </div>
    </>
  )
}
