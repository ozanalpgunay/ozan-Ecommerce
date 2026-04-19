import React, { useEffect, useMemo, useState } from 'react'

export default function Checkout() {
  const [cartItems, setCartItems] = useState([])

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) ?? []
    setCartItems(storedCart)
  }, [])

  const subtotal = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  }, [cartItems])

  const shipping = cartItems.length > 0 ? 9.99 : 0
  const total = (subtotal + shipping).toFixed(2)

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h1 className="custom-page-title mb-2">Checkout</h1>
        <p className="text-secondary mb-0">
          Sipariş bilgilerini gözden geçir ve teslimat adımına hazırlan.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="custom-section-box mb-4">
            <h4 className="fw-bold mb-4">Teslimat Bilgileri</h4>

            <div className="row g-3">
              <div className="col-md-6">
                <input className="form-control shop-search" placeholder="Ad" />
              </div>
              <div className="col-md-6">
                <input className="form-control shop-search" placeholder="Soyad" />
              </div>
              <div className="col-12">
                <input className="form-control shop-search" placeholder="Adres" />
              </div>
              <div className="col-md-6">
                <input className="form-control shop-search" placeholder="Şehir" />
              </div>
              <div className="col-md-6">
                <input className="form-control shop-search" placeholder="Posta Kodu" />
              </div>
            </div>
          </div>

          <div className="custom-section-box">
            <h4 className="fw-bold mb-4">Ödeme Bilgileri</h4>

            <div className="row g-3">
              <div className="col-12">
                <input className="form-control shop-search" placeholder="Kart Üzerindeki İsim" />
              </div>
              <div className="col-12">
                <input className="form-control shop-search" placeholder="Kart Numarası" />
              </div>
              <div className="col-md-6">
                <input className="form-control shop-search" placeholder="AA/YY" />
              </div>
              <div className="col-md-6">
                <input className="form-control shop-search" placeholder="CVV" />
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="custom-section-box">
            <h4 className="fw-bold mb-4">Sipariş Özeti</h4>

            <div className="d-flex flex-column gap-3 mb-4">
              {cartItems.map((item) => (
                <div key={item.id} className="d-flex justify-content-between align-items-start gap-3">
                  <div>
                    <h6 className="fw-bold mb-1">{item.title}</h6>
                    <small className="text-secondary">Adet: {item.quantity}</small>
                  </div>
                  <span className="fw-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <hr />

            <div className="d-flex justify-content-between mb-2">
              <span className="text-secondary">Ara Toplam</span>
              <span className="fw-semibold">${subtotal.toFixed(2)}</span>
            </div>

            <div className="d-flex justify-content-between mb-2">
              <span className="text-secondary">Kargo</span>
              <span className="fw-semibold">${shipping.toFixed(2)}</span>
            </div>

            <div className="d-flex justify-content-between mt-4">
              <span className="fw-bold">Toplam</span>
              <span className="fw-bold fs-4" style={{ color: 'var(--accent)' }}>
                ${total}
              </span>
            </div>

            <button
              className="btn w-100 btn-lg mt-4"
              style={{
                background: 'var(--accent)',
                color: 'white',
                border: 'none',
              }}
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent('showToast', {
                    detail: { message: 'Sipariş başarıyla oluşturuldu.' },
                  })
                )
              }
            >
              Siparişi Onayla
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}