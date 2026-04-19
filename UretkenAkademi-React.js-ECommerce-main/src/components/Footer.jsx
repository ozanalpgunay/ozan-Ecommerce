import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4 align-items-start">
          <div className="col-lg-4">
            <h4 className="fw-bold text-white mb-3">eTicaret</h4>
            <p className="footer-text mb-0">
              Modern, güvenilir ve kullanıcı dostu alışveriş deneyimi sunmak için
              geliştirilen örnek e-commerce uygulaması.
            </p>
          </div>

          <div className="col-lg-4">
            <h5 className="footer-title">Hızlı Linkler</h5>
            <div className="d-flex flex-column gap-2">
              <Link to="/" className="footer-link">Anasayfa</Link>
              <Link to="/products" className="footer-link">Ürünler</Link>
              <Link to="/about" className="footer-link">Hakkımızda</Link>
              <Link to="/contact" className="footer-link">İletişim</Link>
            </div>
          </div>

          <div className="col-lg-4">
            <h5 className="footer-title">İletişim</h5>
            <div className="d-flex flex-column gap-2">
              <a href="mailto:ozanalpgunay12@gmail.com" className="footer-link">
                ozanalpgunay12@gmail.com
              </a>
              <a
                href="https://github.com/ozanalpgunay"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                github.com/ozanalpgunay
              </a>
              <a
                href="https://www.linkedin.com/in/ozan-alp-g%C3%BCnay-691b15385/?skipRedirect=true"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                LinkedIn Profili
              </a>
            </div>
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="d-flex justify-content-between flex-wrap gap-2">
          <p className="footer-copy mb-0">© 2026 Ozan Alp Günay. Tüm hakları saklıdır.</p>
          <p className="footer-copy mb-0">React + Bootstrap E-Commerce Project</p>
        </div>
      </div>
    </footer>
  )
}