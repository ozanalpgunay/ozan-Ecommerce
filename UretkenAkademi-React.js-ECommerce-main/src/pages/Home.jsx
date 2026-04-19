import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loadingDeals, setLoadingDeals] = useState(true)

  const categories = [
    {
      title: 'Erkek Giyim',
      desc: 'Günlük ve modern stil ürünlerini keşfet.',
      icon: 'bi bi-person-standing',
      color: '#2563eb',
      path: '/products?search=shirt',
    },
    {
      title: 'Takı & Aksesuar',
      desc: 'Şık ve dikkat çekici aksesuar seçenekleri.',
      icon: 'bi bi-gem',
      color: '#f97316',
      path: '/products?search=ring',
    },
    {
      title: 'Elektronik',
      desc: 'Teknoloji ürünlerinde öne çıkan fırsatlar.',
      icon: 'bi bi-cpu',
      color: '#16a34a',
      path: '/products?search=ssd',
    },
  ]

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data)
        setLoadingDeals(false)
      })
      .catch((err) => {
        console.log(err)
        setLoadingDeals(false)
      })
  }, [])

  const discountedProducts = useMemo(() => {
    if (!products.length) return []

    const shuffled = [...products].sort(() => 0.5 - Math.random())
    return shuffled.slice(0, 5).map((item) => ({
      ...item,
      oldPrice: Number(item.price).toFixed(2),
      newPrice: (item.price * 0.75).toFixed(2),
      discountRate: 25,
    }))
  }, [products])

  return (
    <div className="container py-5">
      <div
        className="rounded-4 p-4 p-md-5 mb-5"
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%)',
          color: 'white',
          boxShadow: 'var(--shadow-hover)',
        }}
      >
        <div className="row align-items-center g-4">
          <div className="col-lg-7">
            <span className="badge bg-light text-dark px-3 py-2 mb-3">
              Yeni Sezon Koleksiyonu
            </span>

            <h1 className="fw-bold display-5 mb-3">
              Modern, Şık ve Güvenilir Alışveriş Deneyimi
            </h1>

            <p className="fs-5 mb-4" style={{ color: 'rgba(255,255,255,0.85)' }}>
              Giyimden elektroniğe kadar farklı kategorilerde ürünleri keşfet,
              favorilerine ekle ve sepetini kolayca yönet.
            </p>

            <div className="d-flex flex-wrap gap-3">
              <Link to="/products" className="btn btn-light btn-lg px-4 rounded-pill">
                Ürünleri Keşfet
              </Link>

              <Link to="/favorites" className="btn btn-outline-light btn-lg px-4 rounded-pill">
                Favorilerim
              </Link>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="row g-3">
              <div className="col-6">
                <div className="bg-white text-dark rounded-4 p-4 h-100 shadow-sm">
                  <h3 className="fw-bold mb-1">500+</h3>
                  <p className="mb-0 text-secondary">Ürün Çeşidi</p>
                </div>
              </div>

              <div className="col-6">
                <div className="bg-white text-dark rounded-4 p-4 h-100 shadow-sm">
                  <h3 className="fw-bold mb-1">10K+</h3>
                  <p className="mb-0 text-secondary">Mutlu Müşteri</p>
                </div>
              </div>

              <div className="col-6">
                <div className="bg-white text-dark rounded-4 p-4 h-100 shadow-sm">
                  <h3 className="fw-bold mb-1">24/7</h3>
                  <p className="mb-0 text-secondary">Destek Hedefi</p>
                </div>
              </div>

              <div className="col-6">
                <div className="bg-white text-dark rounded-4 p-4 h-100 shadow-sm">
                  <h3 className="fw-bold mb-1">%100</h3>
                  <p className="mb-0 text-secondary">Güvenli Deneyim</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="custom-section-box h-100">
            <div className="mb-3" style={{ color: 'var(--primary)', fontSize: '2rem' }}>
              <i className="bi bi-truck"></i>
            </div>
            <h4 className="fw-bold mb-3">Hızlı Teslimat</h4>
            <p className="text-secondary mb-0">
              Siparişlerini hızlı ve sorunsuz şekilde teslim etmeyi hedefliyoruz.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="custom-section-box h-100">
            <div className="mb-3" style={{ color: 'var(--accent)', fontSize: '2rem' }}>
              <i className="bi bi-shield-check"></i>
            </div>
            <h4 className="fw-bold mb-3">Güvenli Ödeme</h4>
            <p className="text-secondary mb-0">
              Kullanıcı bilgilerini koruyan güvenli ve modern işlem mantığı.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="custom-section-box h-100">
            <div className="mb-3" style={{ color: 'var(--success)', fontSize: '2rem' }}>
              <i className="bi bi-stars"></i>
            </div>
            <h4 className="fw-bold mb-3">Kaliteli Ürünler</h4>
            <p className="text-secondary mb-0">
              Kullanıcıların ilgisini çekecek modern ve çeşitli ürün kategorileri.
            </p>
          </div>
        </div>
      </div>

      <div className="mb-5">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
          <div>
            <h2 className="fw-bold mb-1">Popüler Kategoriler</h2>
            <p className="text-secondary mb-0">
              En çok ilgi gören kategorilere hızlıca göz at.
            </p>
          </div>
          <Link to="/products" className="btn btn-outline-dark rounded-pill px-4">
            Tüm Ürünler
          </Link>
        </div>

        <div className="row g-4">
          {categories.map((category, index) => (
            <div className="col-md-4" key={index}>
              <Link to={category.path} className="text-decoration-none">
                <div
                  className="custom-section-box h-100 product-card-hover"
                  style={{ cursor: 'pointer' }}
                >
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                    style={{
                      width: '64px',
                      height: '64px',
                      background: `${category.color}15`,
                      color: category.color,
                      fontSize: '1.8rem',
                    }}
                  >
                    <i className={category.icon}></i>
                  </div>

                  <h4 className="fw-bold mb-2 text-dark">{category.title}</h4>
                  <p className="text-secondary mb-0">{category.desc}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div
        className="rounded-4 p-4 p-md-5 mb-5"
        style={{
          background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
          color: 'white',
          boxShadow: 'var(--shadow-hover)',
        }}
      >
        <div className="row align-items-center g-4">
          <div className="col-lg-8">
            <span className="badge bg-light text-dark px-3 py-2 mb-3">
              Kampanya
            </span>
            <h2 className="fw-bold mb-3">Seçili Ürünlerde %25’e Varan Fırsatlar</h2>
            <p className="mb-0 fs-5" style={{ color: 'rgba(255,255,255,0.9)' }}>
              Sınırlı süreli kampanyaları kaçırma. Favori ürünlerini şimdi incele
              ve avantajlı fiyatlarla alışverişe başla.
            </p>
          </div>

          <div className="col-lg-4 text-lg-end">
            <Link to="/products" className="btn btn-light btn-lg px-4 rounded-pill">
              Kampanyaları Gör
            </Link>
          </div>
        </div>
      </div>

      <div className="mb-5">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
          <div>
            <h2 className="fw-bold mb-1">İndirimli Ürünler</h2>
            <p className="text-secondary mb-0">
              Rastgele seçilen 5 üründe %25 indirim fırsatı.
            </p>
          </div>
          <span className="badge text-bg-danger px-3 py-2">%25 İndirim</span>
        </div>

        {loadingDeals ? (
          <div className="empty-state-box">
            <h4 className="mb-2">İndirimli ürünler yükleniyor...</h4>
            <p className="mb-0">Lütfen bekleyin.</p>
          </div>
        ) : (
          <div className="row g-4">
            {discountedProducts.map((item) => (
              <div className="col-md-6 col-lg-4 col-xl-2" key={item.id}>
                <Link to={`/products/${item.id}`} className="text-decoration-none">
                  <div className="custom-section-box h-100 product-card-hover position-relative">
                    <span
                      className="position-absolute top-0 end-0 badge bg-danger m-3"
                      style={{ fontSize: '0.8rem' }}
                    >
                      -%{item.discountRate}
                    </span>

                    <div
                      className="d-flex align-items-center justify-content-center mb-3"
                      style={{ height: '180px' }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="img-fluid"
                        style={{ maxHeight: '160px', objectFit: 'contain' }}
                      />
                    </div>

                    <h6
                      className="fw-bold text-dark mb-2"
                      style={{ minHeight: '48px', lineHeight: '1.4' }}
                    >
                      {item.title.length > 35
                        ? item.title.substring(0, 35) + '...'
                        : item.title}
                    </h6>

                    <p className="text-secondary small mb-3 text-uppercase">
                      {item.category}
                    </p>

                    <div className="d-flex flex-column gap-1">
                      <span
                        className="text-decoration-line-through"
                        style={{ color: '#94a3b8', fontSize: '0.95rem' }}
                      >
                        ${item.oldPrice}
                      </span>

                      <span
                        className="fw-bold"
                        style={{ color: 'var(--accent)', fontSize: '1.35rem' }}
                      >
                        ${item.newPrice}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="custom-section-box text-center">
        <h2 className="fw-bold mb-3">Hemen Alışverişe Başla</h2>
        <p className="text-secondary mb-4">
          Kategorileri incele, ürünleri karşılaştır ve istediğin ürünleri sepetine ekle.
        </p>
        <Link to="/products" className="btn btn-dark btn-lg px-4 rounded-pill">
          Ürün Sayfasına Git
        </Link>
      </div>
    </div>
  )
}