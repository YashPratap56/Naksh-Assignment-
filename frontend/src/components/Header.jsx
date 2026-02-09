import React from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Header({ onNavigate }) {
  const items = useCart() || []
  const count = items.reduce((s, i) => s + i.quantity, 0)
  const subtotal = items.reduce((s, i) => s + (i.price || 0) * i.quantity, 0)
  const formatPrice = (v) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(Number(v || 0))

  const auth = useAuth()

  return (
    <header className="header">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div className="brand" onClick={() => onNavigate('products')}>
          <img src="/assets/logo.png" alt="logo" style={{ width: 42, height: 42, marginRight: 8, verticalAlign: 'middle', objectFit: 'cover', borderRadius: 6 }} />
          Mini Shop
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <input className="search header-search" placeholder="Search products, categories..." onKeyDown={(e)=>{if(e.key==='Enter') onNavigate('products')}} />
        <nav className="nav">
          <button className="nav-btn" onClick={() => onNavigate('products')}>Products</button>
          <button className="nav-btn" onClick={() => onNavigate('cart')}>
            Cart <span className="cart-badge">{count}</span>
          </button>
          {auth.user ? (
            <>
              {auth.user.isAdmin && <button className="nav-btn" onClick={() => onNavigate('admin')}>Admin</button>}
              <button className="nav-btn" onClick={() => { auth.clearAuth(); onNavigate('products') }}>Logout</button>
            </>
          ) : (
            <button className="nav-btn" onClick={() => onNavigate('auth')}>Login</button>
          )}
        </nav>
      </div>

      <div className="header-sub">
        <div className="muted">Items: {count}</div>
        <div className="muted">Subtotal: {formatPrice(subtotal)}</div>
      </div>
    </header>
  )
}
