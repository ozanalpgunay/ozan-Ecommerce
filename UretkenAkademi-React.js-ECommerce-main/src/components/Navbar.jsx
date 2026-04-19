import React, { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

const Navbar = ({ user, handleLogout, cartCount }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    const trimmed = searchTerm.trim()

    if (trimmed) {
      navigate(`/products?search=${encodeURIComponent(trimmed)}`)
    } else {
      navigate('/products')
    }
  }

  return (
    <>
      <div className="sticky-top shadow-sm">
        <div className="bg-dark text-white">
          <div className="container py-3">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
              <Link className="navbar-brand text-white m-0" to="/">
                <h3 className="m-0 fw-bold">eTicaret</h3>
              </Link>

              <form className="d-flex flex-grow-1 justify-content-center" onSubmit={handleSearch}>
                <div className="w-100" style={{ maxWidth: '420px' }}>
                  <input
                    type="text"
                    className="form-control rounded-pill border-0 px-4"
                    placeholder="Ürün ara..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </form>

              <div className="d-flex align-items-center gap-3">
                {user ? (
                  <button
                    onClick={handleLogout}
                    className="btn btn-sm btn-outline-light rounded-pill px-3"
                  >
                    Çıkış Yap
                  </button>
                ) : (
                  <Link className="text-white" to="/login">
                    <i className="bi bi-person-fill fs-4"></i>
                  </Link>
                )}

                <Link className="text-white position-relative" to="/cart">
                  <i className="bi bi-basket2-fill fs-4"></i>
                  <span
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                    style={{ fontSize: '0.7rem' }}
                  >
                    {cartCount}
                  </span>
                </Link>

                {user && (
                  <Link className="text-white" to="/favorites">
                    <i className="bi bi-heart-fill fs-5"></i>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom" data-bs-theme="dark">
          <div className="container">
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3">
                <li className="nav-item">
                  <NavLink className="nav-link fw-semibold" to="/">
                    Anasayfa
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link fw-semibold" to="/products">
                    Ürünler
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link fw-semibold" to="/about">
                    Hakkımda
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link fw-semibold" to="/contact">
                    İletişim
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link fw-semibold" to="/cart">
                    Sepet
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </>
  )
}

export default Navbar