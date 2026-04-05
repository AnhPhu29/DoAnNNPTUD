import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axiosConfig';
import { Search, Package, SlidersHorizontal } from 'lucide-react';

const BASE_URL = 'http://localhost:3000/api/v1';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = {};
      if (minPrice) params.min = minPrice;
      const res = await api.get('/products', { params });
      setProducts(res.data);
    } catch {}
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProducts(); }, [minPrice]);

  const getImageUrl = (img) => {
    if (!img) return 'https://i.imgur.com/cHddUCu.jpeg';
    if (img.startsWith('http')) return img;
    return `${BASE_URL}/upload/${img}`;
  };

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title"><Package size={28} /> Sản phẩm</h1>
        <p className="page-subtitle">{filtered.length} sản phẩm được tìm thấy</p>
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            id="product-search"
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <SlidersHorizontal size={16} />
          <input
            id="min-price"
            type="number"
            placeholder="Giá tối thiểu"
            value={minPrice}
            onChange={e => setMinPrice(e.target.value)}
            className="filter-input"
          />
        </div>
      </div>

      {loading ? (
        <div className="skeleton-grid">
          {[...Array(8)].map((_, i) => <div key={i} className="skeleton skeleton-product" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <Package size={60} />
          <h3>Không tìm thấy sản phẩm</h3>
          <p>Thử thay đổi bộ lọc của bạn</p>
        </div>
      ) : (
        <div className="products-grid">
          {filtered.map(product => (
            <Link to={`/products/${product._id}`} key={product._id} className="product-card">
              <div className="product-img-wrap">
                <img
                  src={getImageUrl(product.images?.[0])}
                  alt={product.title}
                  className="product-img"
                  onError={e => e.target.src = 'https://i.imgur.com/cHddUCu.jpeg'}
                />
                <div className="product-overlay">
                  <Package size={18} />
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
    </div>
  );
}
