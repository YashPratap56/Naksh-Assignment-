import React, { useState } from 'react'
import { useDispatchCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'
import formatPrice from '../utils/formatPrice'
import StarRating from './StarRating'

export default function ProductCard({ product, onQuickView, view = 'grid' }) {
  const dispatch = useDispatchCart()
  const { toggle, has } = useWishlist()
  const { addToast } = useToast()
  const [animating, setAnimating] = useState(false)
  const wishlisted = has(product.id)

  function addToCart(e) {
    e.stopPropagation()
    if (product.stock <= 0) return
    dispatch({
      type: 'ADD',
      item: {
        productId: product.id,
        quantity: 1,
        name: product.name,
        price: product.price,
        image: product.image
      }
    })
    setAnimating(true)
    setTimeout(() => setAnimating(false), 600)
    addToast(`${product.name} added to cart`, 'success')
  }

  function handleWishlist(e) {
    e.stopPropagation()
    toggle(product.id)
    addToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist', 'info')
  }

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0

  const stockStatus = product.stock <= 0
    ? { text: 'Out of Stock', cls: 'out-of-stock' }
    : product.stock <= 10
    ? { text: `Only ${product.stock} left`, cls: 'low-stock' }
    : { text: 'In Stock', cls: 'in-stock' }

  if (view === 'list') {
    return (
      <div className="list-card" onClick={() => onQuickView?.(product)}>
        <div className="card-image-wrap">
          {product.badge && <span className={`badge ${product.badge}`}>{product.badge}</span>}
          <img className="card-image" src={product.image} alt={product.name} loading="lazy" onError={(e) => { e.target.onerror = null; e.target.src = '/placeholder.svg' }} />
        </div>
        <div className="card-body">
          <div>
            <span className="brand-text">{product.brand}</span>
            <h3 className="card-title">{product.name}</h3>
            <p className="card-description">{product.description}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <StarRating value={product.rating} />
              <span className="rating-count">({product.reviewCount})</span>
            </div>
          </div>
          <div className="card-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="price">{formatPrice(product.price)}</span>
              {product.originalPrice && <span className="original-price">{formatPrice(product.originalPrice)}</span>}
              {discount > 0 && <span className="discount-tag">{discount}% off</span>}
            </div>
            <div className="card-actions">
              <button className={`btn small ${animating ? 'bounce' : ''}`} onClick={addToCart} disabled={product.stock <= 0}>
                {product.stock <= 0 ? 'Sold Out' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card" onClick={() => onQuickView?.(product)}>
      <div className="card-image-wrap">
        {product.badge && <span className={`badge ${product.badge}`}>{product.badge}</span>}
        <button className={`wishlist-btn ${wishlisted ? 'active' : ''}`} onClick={handleWishlist}>
          {wishlisted ? '❤️' : '🤍'}
        </button>
        <img className="card-image" src={product.image} alt={product.name} loading="lazy" onError={(e) => { e.target.onerror = null; e.target.src = '/placeholder.svg' }} />
      </div>
      <div className="card-body">
        <span className="brand-text">{product.brand}</span>
        <h3 className="card-title">{product.name}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '6px 0' }}>
          <StarRating value={product.rating} />
          <span className="rating-count">({product.reviewCount})</span>
        </div>
        <div className="card-row">
          <div>
            <span className="price">{formatPrice(product.price)}</span>
            {product.originalPrice && <span className="original-price">{formatPrice(product.originalPrice)}</span>}
            {discount > 0 && <span className="discount-tag">{discount}% off</span>}
          </div>
        </div>
        <div className={`stock-indicator ${stockStatus.cls}`}>{stockStatus.text}</div>
        {product.price < 999 && <div className="free-badge">Free delivery over ₹999</div>}
        {product.price >= 999 && <div className="free-badge">✓ Free Delivery</div>}
        <div style={{ marginTop: 10, display: 'flex', gap: 6 }}>
          <button className={`btn small ${animating ? 'bounce' : ''}`} onClick={addToCart} disabled={product.stock <= 0} style={{ flex: 1 }}>
            {product.stock <= 0 ? 'Sold Out' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}
