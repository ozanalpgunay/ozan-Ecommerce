import React, { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from './ProductCard'

export default function Products({ user }) {
  const [products, setProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [loading, setLoading] = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()

  const initialSearch = searchParams.get('search') || ''
  const [searchTerm, setSearchTerm] = useState(initialSearch)

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
      .catch((err) => {
        console.log(err)
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    const querySearch = searchParams.get('search') || ''
    setSearchTerm(querySearch)
  }, [searchParams])

  const categories = useMemo(() => {
    const allCategories = products.map((item) => item.category)
    return ['all', ...new Set(allCategories)]
  }, [products])

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchesSearch = item.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase())

      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [products, searchTerm, selectedCategory])

  const handleSearchChange = (value) => {
    setSearchTerm(value)

    if (value.trim()) {
      setSearchParams({ search: value })
    } else {
      setSearchParams({})
    }
  }

  return (
    <div className="container py-4">
      <div className="mb-4">
        <h1 className="custom-page-title mb-2">Ürünler</h1>
        <p className="text-secondary mb-0">
          Arama yapabilir, kategori seçebilir ve ürünleri daha rahat inceleyebilirsin.
        </p>
      </div>

      <div className="shop-toolbar mb-4">
        <div className="row g-3 align-items-center">
          <div className="col-md-7">
            <input
              type="text"
              className="form-control shop-search"
              placeholder="Ürün ara..."
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
            />
          </div>

          <div className="col-md-5">
            <select
              className="form-select shop-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((category, index) => (
                <option key={index} value={category}>
                  {category === 'all' ? 'Tüm Kategoriler' : category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="d-flex flex-wrap gap-2 mt-3">
          <span className="filter-chip">
            Toplam: {filteredProducts.length} ürün
          </span>

          {selectedCategory !== 'all' && (
            <span className="filter-chip">Kategori: {selectedCategory}</span>
          )}

          {searchTerm && (
            <span className="filter-chip">Arama: {searchTerm}</span>
          )}
        </div>
      </div>

      {loading ? (
        <div className="empty-state-box">
          <h4 className="mb-2">Ürünler yükleniyor...</h4>
          <p className="mb-0">Lütfen bekleyin.</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="empty-state-box">
          <h4 className="mb-2">Sonuç bulunamadı</h4>
          <p className="mb-0">
            Arama kelimesini veya kategori seçimini değiştirmeyi deneyebilirsin.
          </p>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {filteredProducts.map((item) => (
            <ProductCard key={item.id} item={item} user={user} />
          ))}
        </div>
      )}
    </div>
  )
}