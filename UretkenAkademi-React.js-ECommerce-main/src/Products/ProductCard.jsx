import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({ item, user }) {
  function handleFavorite(product) {
    let localFavs = JSON.parse(localStorage.getItem('favorites')) ?? []
    const itemIndex = localFavs.findIndex((localItem) => product.id === localItem.id)

    if (itemIndex >= 0) {
      localFavs = localFavs.filter((fav) => fav.id !== product.id)
    } else {
      localFavs.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
      })
    }

    localStorage.setItem('favorites', JSON.stringify(localFavs))
  }

  function addToCart(product) {
    const cartItems = JSON.parse(localStorage.getItem('cart')) ?? []
    const existingItem = cartItems.find((cartItem) => cartItem.id === product.id)

    let updatedCart

    if (existingItem) {
      updatedCart = cartItems.map((cartItem) =>
        cartItem.id === product.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      )
    } else {
      updatedCart = [
        ...cartItems,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: 1,
        },
      ]
    }

    localStorage.setItem('cart', JSON.stringify(updatedCart))
    window.dispatchEvent(new Event('cartUpdated'))
    window.dispatchEvent(
  new CustomEvent('showToast', {
    detail: { message: 'Ürün sepete eklendi.' },
  })
)
  }

  return (
    <div className="col">
      <div
        className="card h-100 border-0 rounded-4 overflow-hidden product-card-hover"
        style={{
          background: 'var(--surface)',
          boxShadow: 'var(--shadow)',
          border: '1px solid var(--border)',
        }}
      >
        <Link to={`/products/${item.id}`} className="text-decoration-none">
          <div
            className="d-flex align-items-center justify-content-center p-4"
            style={{
              height: '260px',
              background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
            }}
          >
            <img
              className="img-fluid"
              src={item.image}
              alt={item.title}
              style={{ maxHeight: '210px', objectFit: 'contain' }}
            />
          </div>
        </Link>

        <div className="card-body d-flex flex-column">
          <Link to={`/products/${item.id}`} className="text-decoration-none">
            <h5
              className="fw-bold mb-2"
              style={{
                color: 'var(--text)',
                fontSize: '1rem',
                lineHeight: '1.5',
                minHeight: '48px',
              }}
            >
              {item.title.length > 45 ? item.title.substring(0, 45) + '...' : item.title}
            </h5>
          </Link>

          <p
            className="mb-3 text-uppercase"
            style={{
              color: 'var(--muted)',
              fontSize: '0.78rem',
              letterSpacing: '0.4px',
            }}
          >
            {item.category}
          </p>

          <div className="mt-auto d-flex justify-content-between align-items-center">
            <span className="fw-bold" style={{ color: 'var(--accent)', fontSize: '1.35rem' }}>
              ${item.price}
            </span>

            <div className="d-flex gap-2">
              {user && (
                <button
                  type="button"
                  className="btn rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: '42px',
                    height: '42px',
                    border: '1px solid #fecaca',
                    background: '#fff1f2',
                    color: '#dc2626',
                  }}
                  onClick={() => handleFavorite(item)}
                >
                  <i className="bi bi-heart-fill"></i>
                </button>
              )}

              <button
                type="button"
                className="btn rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  width: '42px',
                  height: '42px',
                  background: 'var(--primary)',
                  color: 'white',
                  border: 'none',
                }}
                onClick={() => addToCart(item)}
              >
                <i className="bi bi-basket"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}