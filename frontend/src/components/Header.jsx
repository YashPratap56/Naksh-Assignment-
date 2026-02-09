import React, { useState, useEffect, useMemo, useRef } from 'react'
import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'
import { useWishlist } from '../context/WishlistContext'
import debounce from '../utils/debounce'

export default function Header({ onNavigate, onSearch, onCartOpen, currentRoute }) {
  const { count, subtotal } = useCart()
  const { theme, toggle } = useTheme()
  const { count: wishCount } = useWishlist()
  const [scrolled, setScrolled] = useState(false)
  const searchRef = useRef()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleSearch = useMemo(() => debounce((val) => {
    if (onSearch) onSearch(val)
  }, 350), [onSearch])

  useEffect(() => {
    function handleKey(e) {
      if (e.key === '/' && e.target.tagName !== 'INPUT') {
        e.preventDefault()
        searchRef.current?.focus()
      }
      if (e.key === 'Escape') searchRef.current?.blur()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div className="brand" onClick={() => onNavigate('products')}>
          <span style={{ fontSize: '1.4rem' }}>🛍</span> ShopVerse
        </div>
      </div>

      <input
        ref={searchRef}
        className="search"
        placeholder="Search products... (press /)"
        onChange={(e) => handleSearch(e.target.value)}
      />

      <nav className="nav">
        <button className={`nav-btn ${currentRoute === 'products' ? 'active' : ''}`} onClick={() => onNavigate('products')}>Products</button>
        <button className={`nav-btn ${currentRoute === 'wishlist' ? 'active' : ''}`} onClick={() => onNavigate('wishlist')}>
          ♡ {wishCount > 0 && <span className="cart-badge">{wishCount}</span>}
        </button>
        <button className="nav-btn" onClick={onCartOpen}>
          🛒 <span className="cart-badge">{count}</span>
        </button>
        <button className="theme-toggle" onClick={toggle} title="Toggle theme">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </nav>
    </header>
  )
}
