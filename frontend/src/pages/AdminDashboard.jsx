import React, { useEffect, useState } from 'react'
import apiFetch from '../utils/api'
import AdminProductForm from '../components/AdminProductForm'

export default function AdminDashboard() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [showNew, setShowNew] = useState(false)

  async function load() {
    setLoading(true)
    try {
      const res = await fetch('/products?limit=200')
      const data = await res.json()
      setProducts(data.items || data)
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  async function remove(p) {
    if (!confirm('Delete this product?')) return
    try {
      const id = p._id || p.id
      const res = await apiFetch(`/admin/products/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Delete failed')
      setProducts(products.filter(x => (x._id || x.id) !== (p._id || p.id)))
    } catch (err) { alert(err.message) }
  }

  function onSaved(newP) {
    setShowNew(false)
    setEditing(null)
    load()
  }

  if (loading) return <div>Loading admin...</div>

  return (
    <div className="admin-panel">
      <h2>Admin — Products</h2>
      <div style={{ marginBottom: 12 }}>
        <button className="btn" onClick={() => setShowNew(s => !s)}>{showNew ? 'Close' : 'New Product'}</button>
      </div>

      {showNew && <AdminProductForm onSaved={onSaved} onCancel={() => setShowNew(false)} />}

      <div className="admin-list">
        {products.map(p => (
          <div key={p._id || p.id} className="admin-row">
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <img src={p.image} alt="" style={{ width: 72, height: 72, objectFit: 'cover' }} onError={(e)=>{e.currentTarget.src='/placeholder.svg'}} />
              <div>
                <div style={{ fontWeight: 600 }}>{p.name}</div>
                <div className="muted">{p.category} — {p._id || p.id}</div>
              </div>
            </div>
            <div>
              <button className="btn outline small" onClick={() => setEditing(p)}>Edit</button>
              <button className="btn danger small" onClick={() => remove(p)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="modal">
          <div className="modal-body">
            <h3>Edit Product</h3>
            <AdminProductForm product={editing} onSaved={onSaved} onCancel={() => setEditing(null)} />
          </div>
        </div>
      )}
    </div>
  )
}
