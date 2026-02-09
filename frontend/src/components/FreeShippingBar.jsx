import React from 'react'
import formatPrice from '../utils/formatPrice'

export default function FreeShippingBar({ subtotal, threshold = 999 }) {
  const progress = Math.min(100, (subtotal / threshold) * 100)
  const remaining = threshold - subtotal

  if (subtotal >= threshold) {
    return <div className="free-badge" style={{ padding: '8px 0', textAlign: 'center' }}>✓ You get free shipping!</div>
  }

  return (
    <div style={{ margin: '12px 0' }}>
      <div style={{ fontSize: '0.85rem', marginBottom: 6 }}>
        Add {formatPrice(remaining)} more for free shipping
      </div>
      <div className="shipping-bar">
        <div className="shipping-bar-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}
