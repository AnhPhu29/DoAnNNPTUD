import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axiosConfig';
import { Package, Tag, ShoppingCart, Star, ArrowRight, Sparkles } from 'lucide-react';

const BASE_URL = 'http://localhost:3000/api/v1';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/products'),
      api.get('/categories'),
    ]).then(([pRes, cRes]) => {
      setProducts(pRes.data.slice(0, 8));
      setCategories(cRes.data.slice(0, 6));
    }).finally(() => setLoading(false));
  }, []);

  const getImageUrl = (img) => {
    if (!img) return 'https://i.imgur.com/cHddUCu.jpeg';
    if (img.startsWith('http')) return img;
    return `${BASE_URL}/upload/${img}`;
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={14} /> Nền tảng mua sắm hiện đại
          </div>
          <h1 className="hero-title">
            Khám phá <span className="gradient-text">sản phẩm</span><br />tuyệt vời nhất
          </h1>
          <p className="hero-subtitle">
            Hàng ngàn sản phẩm chất lượng với giá cả tốt nhất, giao hàng nhanh chóng và bảo đảm.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn-primary-lg">
              Mua sắm ngay <ArrowRight size={18} />
            </Link>
            <Link to="/categories" className="btn-outline-lg">
              Xem danh mục
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-value">500+</span>
              <span className="stat-label">Sản phẩm</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-value">50+</span>
              <span className="stat-label">Danh mục</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-value">1K+</span>
              <span className="stat-label">Khách hàng</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-blob"></div>
          <div className="hero-cards-stack">
            {[...Array(3)].map((_, i) => (
              <div key={i} className={`hero-card-float card-float-${i}`}>
                <Package size={20} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">
            <Tag size={22} /> Danh mục nổi bật
          </h2>
          <Link to="/categories" className="see-all-link">Xem tất cả <ArrowRight size={14} /></Link>
        </div>
        {loading ? (
          <div className="skeleton-grid">
            {[...Array(6)].map((_, i) => <div key={i} className="skeleton skeleton-category" />)}
          </div>
        ) : (
          <div className="categories-grid">
            {categories.map(cat => (
              <Link to={`/categories/${cat._id}/products`} key={cat._id} className="category-card">
                <div className="category-icon-wrap">
                  {cat.image ? (
                    <img src={getImageUrl(cat.image)} alt={cat.name} className="category-img" />
                  ) : (
                    <Tag size={28} />
                  )}
                </div>
                <span className="category-name">{cat.name}</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Products Section */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">
            <Star size={22} /> Sản phẩm mới nhất
          </h2>
          <Link to="/products" className="see-all-link">Xem tất cả <ArrowRight size={14} /></Link>
        </div>
        {loading ? (
          <div className="skeleton-grid">
            {[...Array(8)].map((_, i) => <div key={i} className="skeleton skeleton-product" />)}
          </div>
        ) : (
          <div className="products-grid">
            {products.map(product => (
              <Link to={`/products/${product._id}`} key={product._id} className="product-card">
                <div className="product-img-wrap">
                  <img
                    src={getImageUrl(product.images?.[0])}
                    alt={product.title}
                    className="product-img"
                    onError={e => e.target.src = 'https://i.imgur.com/cHddUCu.jpeg'}
                  />
                  <div className="product-overlay">
                    <ShoppingCart size={18} />
                  </div>
                </div>
                <div className="product-info">
                  <p className="product-category">{product.category?.name || 'Chung'}</p>
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-price">{product.price?.toLocaleString('vi-VN')}₫</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
