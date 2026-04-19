import React from 'react'
import { Link } from 'react-router-dom'

export default function PageNotFound() {
  return (
    <div className="container py-5">
      <div className="notfound-box text-center">
        <div className="notfound-code">404</div>
        <h1 className="fw-bold mb-3">Aradığın sayfa bulunamadı</h1>
        <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: '620px' }}>
          Ulaşmaya çalıştığın sayfa taşınmış, silinmiş olabilir ya da bağlantı hatalı olabilir.
          Ana sayfaya dönerek alışverişe devam edebilirsin.
        </p>

        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Link to="/" className="btn btn-dark btn-lg rounded-pill px-4">
            Ana Sayfaya Dön
          </Link>

          <Link to="/products" className="btn btn-outline-primary btn-lg rounded-pill px-4">
            Ürünleri İncele
          </Link>
        </div>
      </div>
    </div>
  )
}