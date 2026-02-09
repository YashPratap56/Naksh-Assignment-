import React, { useEffect, useState, useMemo } from 'react'
import ProductCard from '../components/ProductCard'
import SkeletonCard from '../components/SkeletonCard'
import CategoryChips from '../components/CategoryChips'
import ProductModal from '../components/ProductModal'
import useRecentlyViewed from '../hooks/useRecentlyViewed'

export default function ProductList({ searchQuery }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [sort, setSort] = useState('')
  const [category, setCategory] = useState('')
  const [view, setView] = useState('grid')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [priceRange, setPriceRange] = useState([0, 15000])
  const { items: recentlyViewed, add: addViewed } = useRecentlyViewed()

  useEffect(() => {
    let mounted = true
    async function load() {
      setLoading(true)
      try {
        const params = new URLSearchParams()
        if (searchQuery) params.set('q', searchQuery)
        if (sort) params.set('sort', sort)
        if (category) params.set('category', category)
        params.set('limit', '50')
        const res = await fetch(`/products?${params}`)
        const data = await res.json()
        if (mounted) setProducts(data.items || data || [])
      } catch (err) {
        console.error(err)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [searchQuery, sort, category])

  const filtered = useMemo(() => {
    return products.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
  }, [products, priceRange])

  function openProduct(product) {
    setSelectedProduct(product)
    addViewed(product)
  }

  return (
    <div className="page-transition">
      <div className="breadcrumb">
        <span>Home</span>
        <span>/</span>
        <span>{category || 'All Products'}</span>
      </div>

      <CategoryChips active={category} onChange={(c) => setCategory(c)} />

      <div className="controls">
        <select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="">Sort by</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
          <option value="rating_desc">Top Rated</option>
        </select>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem' }}>
          <span>₹{priceRange[0]}</span>
          <input type="range" min="0" max="15000" step="100" value={priceRange[1]} onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])} className="price-range" />
          <span>₹{priceRange[1]}</span>
        </div>

        <div className="view-toggle">
          <button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')} title="Grid view">▦</button>
          <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')} title="List view">☰</button>
        </div>

        <span style={{ color: 'var(--muted)', fontSize: '0.85rem', marginLeft: 'auto' }}>
          {filtered.length} product{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {loading ? (
        <div className="grid">
          {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>🔍</div>
          <h3>No products found</h3>
          <p>Try adjusting your filters or search query</p>
        </div>
      ) : view === 'grid' ? (
        <div className="grid">
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} view="grid" onQuickView={openProduct} />
          ))}
        </div>
      ) : (
        <div>
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} view="list" onQuickView={openProduct} />
          ))}
        </div>
      )}

      {recentlyViewed.length > 0 && (
        <div style={{ marginTop: 48 }}>
          <h3>Recently Viewed</h3>
          <div className="recently-viewed">
            {recentlyViewed.map(p => (
              <ProductCard key={p.id} product={p} view="grid" onQuickView={openProduct} />
            ))}
          </div>
        </div>
      )}

      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </div>
  )
}
