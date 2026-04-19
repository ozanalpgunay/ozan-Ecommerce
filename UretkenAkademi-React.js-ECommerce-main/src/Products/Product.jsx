import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function Product() {
  const { productId } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isAddedToCart, setIsAddedToCart] = useState(false)

  useEffect(() => {
    async function getProduct() {
      try {
        setLoading(true)
        setError('')

        const res = await fetch(`https://fakestoreapi.com/products/${productId}`)

        if (!res.ok) {
          throw new Error('Ürün alınamadı')
        }

        const data = await res.json()
        setProduct(data)
      } catch (err) {
        console.log(err)
        setError('Ürün yüklenirken bir hata oluştu.')
      } finally {
        setLoading(false)
      }
    }

    if (productId) {
      getProduct()
    } else {
      setLoading(false)
      setError('Geçersiz ürün.')
    }
  }, [productId])

  const addToCart = () => {
    if (!product) return

    const cartItems = JSON.parse(localStorage.getItem('cart')) ?? []
    const existingItem = cartItems.find((item) => item.id === product.id)

    let updatedCart

    if (existingItem) {
      updatedCart = cartItems.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      )
    } else {
      updatedCart = [...cartItems, { ...product, quantity: 1 }]
    }

    localStorage.setItem('cart', JSON.stringify(updatedCart))
    window.dispatchEvent(new Event('cartUpdated'))
    setIsAddedToCart(true)
  }

  const buyNow = () => {
  addToCart()
  window.dispatchEvent(
    new CustomEvent('showToast', {
      detail: { message: 'Ürün sepete eklendi.' },
    })
  )
}

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <h4>Ürün yükleniyor...</h4>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container py-5 text-center">
        <div className="empty-state-box">
          <h4 className="mb-2">Bir sorun oluştu</h4>
          <p className="mb-0">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-5">
      <div
        className="rounded-4 p-4 p-md-5"
        style={{
          background: 'var(--surface)',
          boxShadow: 'var(--shadow)',
          border: '1px solid var(--border)',
        }}
      >
        <div className="row g-5 align-items-center">
          <div className="col-md-5">
            <div
              className="rounded-4 d-flex align-items-center justify-content-center p-4"
              style={{
                minHeight: '420px',
                background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
                border: '1px solid var(--border)',
              }}
            >
              <img
                src={product.image}
                className="img-fluid"
                alt={product.title}
                style={{ maxHeight: '360px', objectFit: 'contain' }}
              />
            </div>
          </div>

          <div className="col-md-7">
            <span
              className="badge mb-3"
              style={{ background: 'var(--primary)', color: 'white' }}
            >
              {product.category}
            </span>

            <h2 className="fw-bold mb-3" style={{ color: 'var(--text)' }}>
              {product.title}
            </h2>

            <p className="fs-5 mb-4" style={{ color: 'var(--muted)', lineHeight: '1.8' }}>
              {product.description}
            </p>

            <div className="d-flex align-items-center gap-3 mb-4 flex-wrap">
              <span className="fw-bold" style={{ fontSize: '2rem', color: 'var(--accent)' }}>
                ${product.price}
              </span>

              {product.rating && (
                <span className="badge bg-warning text-dark fs-6">
                  ⭐ {product.rating.rate} / 5
                </span>
              )}
            </div>

            <div className="d-flex flex-wrap gap-3">
              <button
                className="btn btn-lg px-4"
                style={{
                  background: 'var(--primary)',
                  color: 'white',
                  border: 'none',
                }}
                onClick={addToCart}
              >
                Sepete Ekle
              </button>

              <button
                className="btn btn-lg px-4"
                style={{
                  background: 'var(--accent)',
                  color: 'white',
                  border: 'none',
                }}
                onClick={buyNow}
              >
                Hemen Satın Al
              </button>
            </div>

            {isAddedToCart && (
              <p className="fw-semibold mt-3 mb-0" style={{ color: 'var(--success)' }}>
                Ürün başarıyla sepete eklendi.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}