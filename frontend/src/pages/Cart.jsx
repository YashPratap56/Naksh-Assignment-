import React from 'react'
import { useCart, useDispatchCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import formatPrice from '../utils/formatPrice'
import FreeShippingBar from '../components/FreeShippingBar'

export default function Cart() {
  const { items, subtotal, shipping, discount, tax, total, coupon } = useCart()
  const dispatch = useDispatchCart()
  const { addToast } = useToast()

  function updateQty(productId, delta) {
    const item = items.find(i => i.productId === productId)
    if (!item) return
    const next = item.quantity + delta
    if (next < 1) {
      dispatch({ type: 'REMOVE', productId })
      addToast('Item removed from cart', 'info')
    } else {
      dispatch({ type: 'UPDATE', productId, quantity: next })
    }
  }

  function remove(productId) {
    dispatch({ type: 'REMOVE', productId })
    addToast('Item removed from cart', 'info')
  }

  return (
    <div className="page-transition">
      <div className="breadcrumb">
        <span>Home</span><span>/</span><span>Cart</span>
      </div>

      <h2>Shopping Cart</h2>

      {items.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: '4rem', marginBottom: 16 }}>🛒</div>
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added anything yet</p>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ flex: 2, minWidth: 300 }}>
            <FreeShippingBar subtotal={subtotal} />

            {items.map(it => (
              <div className="cart-item" key={it.productId}>
                <img className="cart-item-image" src={it.image} alt={it.name} onError={(e) => { e.target.onerror = null; e.target.src = '/placeholder.svg' }} />
                <div className="cart-item-info">
                  <strong>{it.name}</strong>
                  <div style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{formatPrice(it.price)} each</div>
                  <div style={{ fontWeight: 600, marginTop: 4 }}>{formatPrice(it.price * it.quantity)}</div>
                </div>
                <div className="cart-item-actions">
                  <div className="quantity-stepper">
                    <button onClick={() => updateQty(it.productId, -1)}>−</button>
                    <span>{it.quantity}</span>
                    <button onClick={() => updateQty(it.productId, 1)}>+</button>
                  </div>
                  <button className="btn icon" onClick={() => remove(it.productId)} title="Remove">🗑</button>
                </div>
              </div>
            ))}

            <div style={{ marginTop: 12 }}>
              <button className="btn outline danger" onClick={() => { dispatch({ type: 'CLEAR' }); addToast('Cart cleared', 'info') }}>
                Clear Cart
              </button>
            </div>
          </div>

          <div style={{ flex: 1, minWidth: 280 }}>
            <div className="cart-summary" style={{ background: 'var(--card)', borderRadius: 12, boxShadow: 'var(--shadow)', position: 'sticky', top: 80 }}>
              <h3 style={{ margin: '0 0 16px' }}>Order Summary</h3>
              <div className="summary-row"><span>Subtotal ({items.length} items)</span><span>{formatPrice(subtotal)}</span></div>
              {discount > 0 && (
                <div className="summary-row" style={{ color: '#059669' }}>
                  <span>Discount ({coupon?.code})</span>
                  <span>−{formatPrice(discount)}</span>
                </div>
              )}
              <div className="summary-row"><span>GST (18%)</span><span>{formatPrice(tax)}</span></div>
              <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
              <div className="divider" />
              <div className="summary-row" style={{ fontWeight: 700, fontSize: '1.15rem' }}>
                <span>Total</span><span>{formatPrice(total)}</span>
              </div>
              <button className="btn" style={{ width: '100%', marginTop: 16, padding: '14px 0' }}>
                Place Order
              </button>
              <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--muted)', marginTop: 8 }}>
                Secure checkout powered by ShopVerse
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
