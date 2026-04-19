function Contact() {
  return (
    <div className="container py-5">
      <div className="bg-white rounded-4 shadow-sm p-4 p-md-5">
        <div className="text-center mb-5">
          <span className="badge text-bg-dark px-3 py-2 mb-3">İletişim</span>
          <h1 className="fw-bold mb-3">Bizimle İletişime Geçin</h1>
          <p className="text-secondary mx-auto" style={{ maxWidth: '760px' }}>
            Soru, öneri veya destek talepleriniz için aşağıdaki iletişim kanallarını
            kullanabilirsiniz.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <a
              href="mailto:ozanalpgunay12@gmail.com"
              className="text-decoration-none text-dark"
            >
              <div className="card h-100 border-0 shadow-sm rounded-4">
                <div className="card-body p-4">
                  <h4 className="fw-bold mb-3">E-Posta</h4>
                  <p className="mb-2">ozanalpgunay12@gmail.com</p>
                  <small className="text-secondary">Mail uygulamasında yeni mesaj oluşturur</small>
                </div>
              </div>
            </a>
          </div>

          <div className="col-md-4">
            <a
              href="https://github.com/ozanalpgunay"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-dark"
            >
              <div className="card h-100 border-0 shadow-sm rounded-4">
                <div className="card-body p-4">
                  <h4 className="fw-bold mb-3">GitHub</h4>
                  <p className="mb-2">github.com/ozanalpgunay</p>
                  <small className="text-secondary">Projelerimi ve repolarımı görüntüle</small>
                </div>
              </div>
            </a>
          </div>

          <div className="col-md-4">
            <a
              href="https://www.linkedin.com/in/ozan-alp-g%C3%BCnay-691b15385/?skipRedirect=true"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-dark"
            >
              <div className="card h-100 border-0 shadow-sm rounded-4">
                <div className="card-body p-4">
                  <h4 className="fw-bold mb-3">LinkedIn</h4>
                  <p className="mb-2">Ozan Alp Günay</p>
                  <small className="text-secondary">Profilimi ve kariyer bilgilerimi incele</small>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact