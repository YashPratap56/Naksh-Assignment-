import React, { useState } from 'react'
import { useDispatchCart } from '../context/CartContext'
import formatPrice from '../utils/formatPrice'

export default function ProductModal({ product, onClose }) {
  const dispatch = useDispatchCart()
  const [qty, setQty] = useState(1)

  function addToCart() {
    dispatch({ type: 'ADD', item: { productId: product.id, quantity: qty, name: product.name, price: product.price, image: product.image } })
    onClose()
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="modal-left">
          <img
            className="modal-image"
            src={product.image}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.onerror = null
              e.currentTarget.src = '/placeholder.svg'
            }}
          />
        </div>
        <div className="modal-right">
          <h2>{product.name}</h2>
          <p className="muted">{formatPrice(product.price)}</p>
          <p className="modal-desc">{product.description || 'No description available.'}</p>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 12 }}>
            <label style={{ fontSize: 14, color: '#333' }}>Quantity</label>
            <input type="number" min="1" value={qty} onChange={(e) => setQty(Number(e.target.value || 1))} />
          </div>

          <div style={{ marginTop: 18, display: 'flex', gap: 10 }}>
            <button className="btn" onClick={addToCart}>Add to Cart</button>
            <button className="btn outline" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  )
}
