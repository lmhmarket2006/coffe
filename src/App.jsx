import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import ProtectedRoute from './components/ProtectedRoute'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import ReservePage from './pages/ReservePage'
import AdminDashboard from './pages/AdminDashboard'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'
import AboutPage from './pages/AboutPage'

export default function App() {
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <AuthProvider>
      <LanguageProvider>
        <CartProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="*" element={
                <div className="min-h-screen bg-white text-[#111]">
                  <Navbar onCartOpen={() => setCartOpen(true)} />
                  <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
                  <main>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/menu" element={<MenuPage />} />
                      <Route path="/reserve" element={<ReservePage />} />
                      <Route path="/about" element={<AboutPage />} />
                      <Route path="/admin" element={
                        <ProtectedRoute>
                          <AdminDashboard />
                        </ProtectedRoute>
                      } />
                      <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                  </main>
                  <Footer />
                </div>
              } />
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </LanguageProvider>
    </AuthProvider>
  )
}
