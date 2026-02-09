import React, { useEffect, useState, useMemo } from 'react'
import ProductCard from '../components/ProductCard'

export default function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('')
  const [page, setPage] = useState(1)
  const [limit] = useState(12)
  const [total, setTotal] = useState(0)
  const [category, setCategory] = useState('')

  useEffect(() => {
    let mounted = true
    async function fetchProducts() {
      setLoading(true)
      try {
        const params = new URLSearchParams()
        if (q) params.set('q', q)
        if (sort) params.set('sort', sort)
        if (category) params.set('category', category)
        params.set('page', page)
        params.set('limit', limit)
        const res = await fetch(`/products?${params.toString()}`)
        const data = await res.json()
        if (!mounted) return
        setProducts(data.items || data)
        setTotal(data.total || (data.items ? data.items.length : 0))
      } catch (err) {
        console.error(err)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    fetchProducts()
    return () => { mounted = false }
  }, [q, sort, page, limit, category])

  const categories = useMemo(() => {
    const set = new Set((products || []).map(p => p.category).filter(Boolean))
    return Array.from(set)
  }, [products])

  const totalPages = Math.max(1, Math.ceil((total || products.length) / limit))

  if (loading) return <p>Loading products...</p>

  return (
    <div>
      <div className="controls">
        <input
          className="search"
          placeholder="Search products..."
          value={q}
          onChange={(e) => { setQ(e.target.value); setPage(1); }}
        />
        <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
          <option value="">All categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }}>
          <option value="">Sort</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
          <option value="rating_desc">Top Rated</option>
        </select>
      </div>

      {products.length === 0 ? (
        <div className="empty">No products found.</div>
      ) : (
        <>
          <div className="grid">
            {products.map((p) => (
              <ProductCard key={p._id || p.id} product={p} />
            ))}
          </div>

          <div className="pagination">
            <button disabled={page <= 1} onClick={() => setPage(p => Math.max(1, p - 1))}>Previous</button>
            <span>Page {page} / {totalPages}</span>
            <button disabled={page >= totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))}>Next</button>
          </div>
        </>
      )}
    </div>
  )
}
