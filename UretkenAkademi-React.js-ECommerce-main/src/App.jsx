import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SiteRoutes from './SiteRoutes'

export default function App() {
  const [user, setUser] = useState(null)
  const [cartCount, setCartCount] = useState(0)
  const [toastMessage, setToastMessage] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem('user')) ?? null)
  }, [])

  useEffect(() => {
    const updateCartCount = () => {
      const cartItems = JSON.parse(localStorage.getItem('cart')) ?? []
      const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
      setCartCount(totalCount)
    }

    const showToast = (event) => {
      const message = event.detail?.message || 'İşlem başarılı.'
      setToastMessage(message)

      setTimeout(() => {
        setToastMessage('')
      }, 2500)
    }

    updateCartCount()
    window.addEventListener('cartUpdated', updateCartCount)
    window.addEventListener('showToast', showToast)

    return () => {
      window.removeEventListener('cartUpdated', updateCartCount)
      window.removeEventListener('showToast', showToast)
    }
  }, [])

  const handleLogin = () => {
    const loggedUser = { id: 1, name: 'Ozan Alp' }
    setUser(loggedUser)
    localStorage.setItem('user', JSON.stringify(loggedUser))
    navigate('/')
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <>
      <Navbar user={user} handleLogout={handleLogout} cartCount={cartCount} />

      {toastMessage && (
        <div className="custom-toast-box">
          <i className="bi bi-check-circle-fill me-2"></i>
          {toastMessage}
        </div>
      )}

      <div className="container-fluid mx-0">
        <div className="row py-5 w-100 px-1">
          <SiteRoutes handleLogin={handleLogin} user={user} />
        </div>
      </div>

      <Footer />
    </>
  )
}