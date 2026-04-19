import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Cart() {
  const [cartItems, setCartItems] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) ?? []
    setCartItems(storedCart)
  }, [])

  const updateCart = (updatedCart) => {
    setCartItems(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
    window.dispatchEvent(new Event('cartUpdated'))
  }

  const increaseQuantity = (id) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    )
    updateCart(updatedCart)
  }

  const decreaseQuantity = (id) => {
    const updatedCart = cartItems
      .map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      )
      .filter((item) => item.quantity > 0)

    updateCart(updatedCart)
  }

  const removeItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id)
    updateCart(updatedCart)
  }

  const subtotal = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  }, [cartItems])

  const shipping = cartItems.length > 0 ? 9.99 : 0
  const total = (subtotal + shipping).toFixed(2)

  if (cartItems.length === 0) {
    return (
      <div className="container py-5">
        <div className="empty-state-box">
          <h3 className="mb-2">Sepetin şu anda boş</h3>
          <p className="mb-0">Ürün eklediğinde burada görüntülenecek.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h1 className="custom-page-title mb-2">Sepetim</h1>
        <p className="text-secondary mb-0">
          Sepetindeki ürünleri düzenle ve toplam tutarı görüntüle.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="d-flex flex-column gap-3">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="custom-section-box d-flex flex-wrap align-items-center gap-4"
              >
                <div
                  className="d-flex align-items-center justify-content-center bg-white rounded-4"
                  style={{ width: '120px', height: '120px', border: '1px solid var(--border)' }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ maxWidth: '80px', maxHeight: '90px', objectFit: 'contain' }}
                  />
                </div>

                <div className="flex-grow-1">
                  <h5 className="fw-bold mb-2">{item.title}</h5>
                  <p className="text-secondary mb-1">Birim Fiyat: ${item.price}</p>
                  <p className="mb-0 fw-semibold">
                    Ara Toplam: ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <button
                    className="btn btn-outline-secondary"
                    onClick={() => decreaseQuantity(item.id)}
                  >
                    -
                  </button>

                  <span className="fw-bold px-2">{item.quantity}</span>

                  <button
                    className="btn btn-outline-secondary"
                    onClick={() => increaseQuantity(item.id)}
                  >
                    +
                  </button>
                </div>

                <button
                  className="btn btn-outline-danger"
                  onClick={() => removeItem(item.id)}
                >
                  Sil
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="col-lg-4">
          <div className="custom-section-box">
            <h4 className="fw-bold mb-4">Sipariş Özeti</h4>

            <div className="d-flex justify-content-between mb-3">
              <span className="text-secondary">Ara Toplam</span>
              <span className="fw-semibold">${subtotal.toFixed(2)}</span>
            </div>

            <div className="d-flex justify-content-between mb-3">
              <span className="text-secondary">Kargo</span>
              <span className="fw-semibold">${shipping.toFixed(2)}</span>
            </div>

            <hr />

            <div className="d-flex justify-content-between mb-4">
              <span className="fw-bold">Toplam</span>
              <span className="fw-bold fs-4" style={{ color: 'var(--accent)' }}>
                ${total}
              </span>
            </div>

            <button
              className="btn w-100 btn-lg"
              style={{
                background: 'var(--accent)',
                color: 'white',
                border: 'none',
              }}
              onClick={() => navigate('/checkout')}
            >
              Siparişi Tamamla
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}