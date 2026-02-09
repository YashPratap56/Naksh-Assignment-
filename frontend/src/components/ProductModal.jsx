import React, { useState } from 'react'
import { useDispatchCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'
import formatPrice from '../utils/formatPrice'
import StarRating from './StarRating'

export default function ProductModal({ product, onClose }) {
  const dispatch = useDispatchCart()
  const { toggle, has } = useWishlist()
  const { addToast } = useToast()
  const [qty, setQty] = useState(1)
  const wishlisted = has(product.id)

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0

  function addToCart() {
    dispatch({
      type: 'ADD',
      item: { productId: product.id, quantity: qty, name: product.name, price: product.price, image: product.image }
    })
    addToast(`${product.name} added to cart`, 'success')
    onClose()
  }

  function share() {
    navigator.clipboard?.writeText(`Check out ${product.name} on ShopVerse!`)
    addToast('Link copied to clipboard', 'info')
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-left">
          <img className="modal-image" src={product.image} alt={product.name} onError={(e) => { e.target.onerror = null; e.target.src = '/placeholder.svg' }} />
        </div>
        <div className="modal-right">
          <span className="brand-text">{product.brand}</span>
          <h2 style={{ margin: '4px 0 8px' }}>{product.name}</h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <StarRating value={product.rating} />
            <span className="rating-count">{product.rating} ({product.reviewCount} reviews)</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span className="price" style={{ fontSize: '1.5rem' }}>{formatPrice(product.price)}</span>
            {product.originalPrice && <span className="original-price" style={{ fontSize: '1.1rem' }}>{formatPrice(product.originalPrice)}</span>}
            {discount > 0 && <span className="discount-tag">{discount}% off</span>}
          </div>

          <p style={{ color: 'var(--muted)', lineHeight: 1.6, marginBottom: 16 }}>{product.description}</p>

          {product.tags && (
            <div style={{ marginBottom: 16 }}>
              {product.tags.map(t => <span key={t} className="tag">{t}</span>)}
            </div>
          )}

          <div className={`stock-indicator ${product.stock > 10 ? 'in-stock' : product.stock > 0 ? 'low-stock' : 'out-of-stock'}`}>
            {product.stock > 10 ? 'In Stock' : product.stock > 0 ? `Only ${product.stock} left` : 'Out of Stock'}
          </div>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center', margin: '16px 0' }}>
            <div className="quantity-stepper">
              <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(q => q + 1)}>+</button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn" onClick={addToCart} disabled={product.stock <= 0} style={{ flex: 1 }}>
              {product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <button className={`btn outline ${wishlisted ? 'active' : ''}`} onClick={() => { toggle(product.id); addToast(wishlisted ? 'Removed from wishlist' : 'Saved to wishlist', 'info') }}>
              {wishlisted ? '❤️' : '♡'}
            </button>
            <button className="btn outline" onClick={share} title="Share">↗</button>
          </div>

          <button className="btn outline" onClick={onClose} style={{ width: '100%', marginTop: 10 }}>Close</button>
        </div>
      </div>
    </div>
  )
}
