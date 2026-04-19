# Modern E-Commerce React App

Modern, kullanıcı dostu ve responsive bir e-ticaret arayüzü. Bu proje React, React Router ve Bootstrap kullanılarak geliştirilmiştir. Kullanıcılar ürünleri görüntüleyebilir, arama yapabilir, kategoriye göre filtreleyebilir, favorilere ekleyebilir, sepete ürün atabilir ve checkout akışını inceleyebilir.

## Özellikler

- Ürün listeleme
- Ürün detay sayfası
- Arama sistemi
- Kategori filtreleme
- Favorilere ekleme
- Sepet yönetimi
- Checkout sayfası
- Login ekranı
- 404 sayfası
- Kampanya banner alanı
- İndirimli ürünler bölümü
- LocalStorage ile veri saklama
- Responsive tasarım

## Kullanılan Teknolojiler

- React
- React Router DOM
- Bootstrap
- Bootstrap Icons
- Fake Store API
- LocalStorage

## Proje Yapısı

```bash
src
├── components
│   ├── Footer.jsx
│   └── Navbar.jsx
├── pages
│   ├── About.jsx
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   ├── Contact.jsx
│   ├── Fav.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   └── PageNotFound.jsx
├── Products
│   ├── Categories.jsx
│   ├── Category.jsx
│   ├── index.js
│   ├── Product.jsx
│   ├── ProductCard.jsx
│   ├── Products.jsx
│   └── ProductTemplate.jsx
├── App.jsx
├── index.css
├── main.jsx
├── PrivateRoot.jsx
└── SiteRoutes.jsx