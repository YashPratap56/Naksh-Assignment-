import React, { useState } from 'react'
import { useDispatchCart } from '../context/CartContext'
import ProductModal from './ProductModal'
import formatPrice from '../utils/formatPrice'

export default function ProductCard({ product }) {
  const dispatch = useDispatchCart()
  const [added, setAdded] = useState(false)
  const [open, setOpen] = useState(false)

  function addToCart() {
    dispatch({
      type: 'ADD',
      item: { productId: product._id || product.id, quantity: 1, name: product.name, price: product.price, image: product.image }
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <>
      <div className="card">
        <div className="img-wrap">
          <img
            className="card-image"
            src={product.image}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.onerror = null
              e.currentTarget.src = '/placeholder.svg'
            }}
          />
        </div>

        <div className="card-body">
          <h3 className="card-title">{product.name}</h3>
          <p className="card-description">{product.description}</p>

          <div className="card-row">
            <div className="price">{formatPrice(product.price)}</div>
            <div className="card-actions">
              <button className="btn" onClick={addToCart}>{added ? 'Added' : 'Add to Cart'}</button>
            </div>
          </div>

          <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between' }}>
            <button className="btn outline small" onClick={() => setOpen(true)}>Quick view</button>
            <div className="muted">Free shipping over {formatPrice(1500)}</div>
          </div>
        </div>
      </div>

      {open && <ProductModal product={product} onClose={() => setOpen(false)} />}
    </>
  )
}
