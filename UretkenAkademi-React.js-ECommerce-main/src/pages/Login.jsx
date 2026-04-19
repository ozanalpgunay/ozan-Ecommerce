import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'

export default function Login({ handleLogin, user }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  if (user) {
    return <Navigate to="/" />
  }

  const onSubmit = (e) => {
    e.preventDefault()
    handleLogin()
    window.dispatchEvent(
      new CustomEvent('showToast', {
        detail: { message: 'Başarıyla giriş yapıldı.' },
      })
    )
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8">
          <div className="login-card">
            <div className="text-center mb-4">
              <span className="login-badge">Giriş Yap</span>
              <h1 className="fw-bold mt-3 mb-2">Tekrar Hoş Geldin</h1>
              <p className="text-secondary mb-0">
                Hesabına giriş yaparak favorilerine ve sepetine kaldığın yerden devam et.
              </p>
            </div>

            <form onSubmit={onSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">E-Posta</label>
                <input
                  type="email"
                  className="form-control login-input"
                  placeholder="ornek@mail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Şifre</label>
                <input
                  type="password"
                  className="form-control login-input"
                  placeholder="Şifrenizi girin"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="btn login-btn w-100">
                Giriş Yap
              </button>
            </form>

            <div className="text-center mt-4">
              <small className="text-secondary">
                Demo giriş sistemi aktif. Butona basman yeterli.
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}