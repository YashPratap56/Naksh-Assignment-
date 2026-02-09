import React, { useState, useEffect } from 'react'
import apiFetch from '../utils/api'

export default function AdminProductForm({ product = null, onSaved, onCancel }) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState('')
  const [category, setCategory] = useState('')
  const [stock, setStock] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (product) {
      setName(product.name || '')
      setPrice(product.price || '')
      setDescription(product.description || '')
      setImage(product.image || '')
      setCategory(product.category || '')
      setStock(product.stock || 0)
    }
  }, [product])

  async function submit(e) {
    e.preventDefault(); setLoading(true)
    try {
      const payload = { name, price: Number(price), description, image, category, stock: Number(stock) }
      let res
      if (product && (product._id || product.id)) {
        const id = product._id || product.id
        res = await apiFetch(`/admin/products/${id}`, { method: 'PUT', body: JSON.stringify(payload) })
      } else {
        res = await apiFetch('/admin/products', { method: 'POST', body: JSON.stringify(payload) })
      }
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Save failed')
      if (onSaved) onSaved(data)
    } catch (err) {
      alert(err.message)
    } finally { setLoading(false) }
  }

  return (
    <form className="admin-product-form" onSubmit={submit}>
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
      <input placeholder="Price" type="number" value={price} onChange={e=>setPrice(e.target.value)} required />
      <input placeholder="Category" value={category} onChange={e=>setCategory(e.target.value)} />
      <input placeholder="Image URL" value={image} onChange={e=>setImage(e.target.value)} />
      <input placeholder="Stock" type="number" value={stock} onChange={e=>setStock(e.target.value)} />
      <textarea placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="btn" disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
        <button type="button" className="btn outline" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}
