import React, { useEffect, useState } from 'react'
import { useWishlist } from '../context/WishlistContext'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'

export default function Wishlist() {
  const { ids } = useWishlist()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState(null)

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        const res = await fetch('/products?limit=100')
        const data = await res.json()
        const all = data.items || data || []
        setProducts(all.filter(p => ids.includes(p.id)))
      } catch (err) {
        console.error(err)
      }
      setLoading(false)
    }
    load()
  }, [ids])

  return (
    <div className="page-transition">
      <div className="breadcrumb">
        <span>Home</span><span>/</span><span>Wishlist</span>
      </div>

      <h2>My Wishlist ({ids.length})</h2>

      {loading ? (
        <p>Loading...</p>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>♡</div>
          <h3>Your wishlist is empty</h3>
          <p>Save items you love by tapping the heart icon</p>
        </div>
      ) : (
        <div className="grid">
          {products.map(p => (
            <ProductCard key={p.id} product={p} view="grid" onQuickView={setSelectedProduct} />
          ))}
        </div>
      )}

      {selectedProduct && <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
    </div>
  )
}
