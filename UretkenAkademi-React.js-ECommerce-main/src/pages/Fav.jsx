import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Fav() {
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    const localFavs = JSON.parse(localStorage.getItem('favorites')) ?? []
    setFavorites(localFavs)
  }, [])

  const removeFavorite = (id) => {
    const updatedFavs = favorites.filter((item) => item.id !== id)
    setFavorites(updatedFavs)
    localStorage.setItem('favorites', JSON.stringify(updatedFavs))
  }

  if (favorites.length === 0) {
    return (
      <div className="container py-5">
        <div className="empty-state-box">
          <h3 className="mb-2">Favori listen şu anda boş</h3>
          <p className="mb-0">Beğendiğin ürünleri favorilere eklediğinde burada göreceksin.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h1 className="custom-page-title mb-2">Favorilerim</h1>
        <p className="text-secondary mb-0">
          Beğendiğin ürünleri burada görüntüleyebilir ve yönetebilirsin.
        </p>
      </div>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {favorites.map((item) => (
          <div className="col" key={item.id}>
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
                    className="fw-bold mb-3"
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

                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <span className="fw-bold" style={{ color: 'var(--accent)', fontSize: '1.35rem' }}>
                    ${item.price}
                  </span>

                  <button
                    className="btn btn-outline-danger rounded-pill px-3"
                    onClick={() => removeFavorite(item.id)}
                  >
                    Kaldır
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}