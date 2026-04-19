function About() {
  return (
    <div className="container py-5">
      <div className="bg-white rounded-4 shadow-sm p-4 p-md-5">
        <div className="text-center mb-5">
          <span className="badge text-bg-dark px-3 py-2 mb-3">Hakkımızda</span>
          <h1 className="fw-bold mb-3">Modern ve Güvenilir Alışveriş Deneyimi</h1>
          <p className="text-secondary mx-auto" style={{ maxWidth: '800px' }}>
            eTicaret platformumuz, kullanıcıların ihtiyaç duyduğu ürünlere hızlı,
            güvenli ve kolay bir şekilde ulaşmasını sağlamak amacıyla geliştirilmiştir.
            Amacımız yalnızca ürün sunmak değil, aynı zamanda kaliteli ve kullanıcı dostu
            bir alışveriş deneyimi oluşturmaktır.
          </p>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm rounded-4">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-3">Güvenli Alışveriş</h4>
                <p className="text-secondary mb-0">
                  Kullanıcı bilgilerinin korunmasına önem veriyor, güvenli ve modern
                  bir alışveriş altyapısı sunmayı hedefliyoruz.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm rounded-4">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-3">Geniş Ürün Yelpazesi</h4>
                <p className="text-secondary mb-0">
                  Giyimden elektroniğe, aksesuardan günlük ihtiyaçlara kadar farklı
                  kategorilerde ürünler sunuyoruz.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm rounded-4">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-3">Kolay Kullanım</h4>
                <p className="text-secondary mb-0">
                  Basit ve anlaşılır arayüz sayesinde ürünleri incelemek, filtrelemek
                  ve sepete eklemek oldukça pratiktir.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="row text-center g-4">
          <div className="col-md-4">
            <div className="bg-light rounded-4 p-4 h-100">
              <h2 className="fw-bold mb-2">10K+</h2>
              <p className="text-secondary mb-0">Mutlu Müşteri</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="bg-light rounded-4 p-4 h-100">
              <h2 className="fw-bold mb-2">500+</h2>
              <p className="text-secondary mb-0">Ürün Çeşidi</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="bg-light rounded-4 p-4 h-100">
              <h2 className="fw-bold mb-2">24/7</h2>
              <p className="text-secondary mb-0">Destek Hedefi</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About