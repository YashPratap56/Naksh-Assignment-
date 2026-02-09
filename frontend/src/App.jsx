import React, { useState } from 'react'
import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'
import Auth from './pages/Auth'
import AdminDashboard from './pages/AdminDashboard'
import ProductList from './pages/ProductList'
import Cart from './pages/Cart'
import Header from './components/Header'

export default function App() {
  const [route, setRoute] = useState('products')

  return (
    <AuthProvider>
      <CartProvider>
      <div className="app">
        <Header onNavigate={setRoute} />

        <main className="container">
          {route === 'products' && <ProductList />}
          {route === 'cart' && <Cart />}
          {route === 'auth' && <React.Suspense fallback={<div>Loading...</div>}><Auth mode="login" onLogin={() => setRoute('products')} /></React.Suspense>}
          {route === 'admin' && <AdminDashboard />}
        </main>

        <footer className="footer">&copy; Mini E-commerce</footer>
      </div>
      </CartProvider>
    </AuthProvider>
  )
}
