import React, { useState, useCallback } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import { ToastProvider } from './context/ToastContext'
import Header from './components/Header'
import CartDrawer from './components/CartDrawer'
import ToastContainer from './components/Toast'
import ScrollToTop from './components/ScrollToTop'
import ProductList from './pages/ProductList'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'

export default function App() {
  const [route, setRoute] = useState('products')
  const [cartOpen, setCartOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const navigate = useCallback((r) => {
    setRoute(r)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <ThemeProvider>
      <ToastProvider>
        <CartProvider>
          <WishlistProvider>
            <div className="app">
              <Header
                onNavigate={navigate}
                onSearch={setSearchQuery}
                onCartOpen={() => setCartOpen(true)}
                currentRoute={route}
              />

              <main className="container">
                {route === 'products' && <ProductList searchQuery={searchQuery} />}
                {route === 'cart' && <Cart />}
                {route === 'wishlist' && <Wishlist />}
              </main>

              <footer className="footer">
                <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
                  <div>
                    <strong>ShopVerse</strong>
                    <p style={{ margin: '4px 0', fontSize: '0.85rem' }}>Your one-stop shop for everything</p>
                  </div>
                  <div style={{ fontSize: '0.85rem' }}>
                    <div>Try coupons: SAVE10 · FLAT200 · WELCOME50</div>
                    <div>Free delivery on orders over ₹999</div>
                  </div>
                  <div style={{ fontSize: '0.85rem' }}>
                    © 2026 ShopVerse. Built with React + Express.
                  </div>
                </div>
              </footer>

              <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} onGoToCart={() => navigate('cart')} />
              <ToastContainer />
              <ScrollToTop />
            </div>
          </WishlistProvider>
        </CartProvider>
      </ToastProvider>
    </ThemeProvider>
  )
}
