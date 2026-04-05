import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/axiosConfig';
import { Tag, ArrowLeft, Package } from 'lucide-react';

const BASE_URL = 'http://localhost:3000/api/v1';

export default function CategoriesPage() {
  const { id } = useParams();
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCat, setSelectedCat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/categories').then(res => {
      setCategories(res.data);
    }).finally(() => setLoading(false));
  }, []);

  const loadCategoryProducts = async (cat) => {
    setSelectedCat(cat);
    setLoading(true);
    try {
      const res = await api.get(`/categories/${cat._id}/products`);
      setProducts(res.data);
    } catch {}
    finally { setLoading(false); }
  };

  const getImageUrl = (img) => {
    if (!img) return null;
    if (img.startsWith('http')) return img;
    return `${BASE_URL}/upload/${img}`;
  };

  const filteredCats = categories.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="page-container">
      {!selectedCat ? (
        <>
          <div className="page-header">
            <h1 className="page-title"><Tag size={28} /> Danh mục</h1>
            <p className="page-subtitle">{categories.length} danh mục</p>
          </div>
          <div className="filter-bar">
            <input
              id="category-search"
              type="text"
              placeholder="Tìm danh mục..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="search-input-full"
            />
          </div>
          {loading ? (
            <div className="skeleton-grid">
              {[...Array(6)].map((_, i) => <div key={i} className="skeleton skeleton-category" />)}
            </div>
          ) : (
            <div className="categories-grid-lg">
              {filteredCats.map(cat => (
                <div key={cat._id} className="category-card-lg" onClick={() => loadCategoryProducts(cat)}>
                  <div className="cat-img-wrap">
                    {getImageUrl(cat.image) ? (
                      <img src={getImageUrl(cat.image)} alt={cat.name} className="cat-img" />
                    ) : (
                      <Tag size={40} />
                    )}
                  </div>
                  <div className="cat-info">
                    <h3>{cat.name}</h3>
                    <p className="cat-product-count">
                      <Package size={13} /> {cat.products?.length || 0} sản phẩm
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        <>
          <button className="back-btn" onClick={() => { setSelectedCat(null); setProducts([]); }}>
            <ArrowLeft size={16} /> Tất cả danh mục
          </button>
          <div className="page-header">
            <h1 className="page-title"><Tag size={28} /> {selectedCat.name}</h1>
            <p className="page-subtitle">{products.length} sản phẩm</p>
          </div>
          {loading ? (
            <div className="skeleton-grid">
              {[...Array(4)].map((_, i) => <div key={i} className="skeleton skeleton-product" />)}
            </div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <Package size={60} />
              <h3>Chưa có sản phẩm</h3>
            </div>
          ) : (
            <div className="products-grid">
              {products.map(product => (
                <Link to={`/products/${product._id}`} key={product._id} className="product-card">
                  <div className="product-img-wrap">
                    <img
                      src={product.images?.[0]?.startsWith('http') ? product.images[0] : `${BASE_URL}/upload/${product.images?.[0]}`}
                      alt={product.title}
                      className="product-img"
                      onError={e => e.target.src = 'https://i.imgur.com/cHddUCu.jpeg'}
                    />
                  </div>
                  <div className="product-info">
                    <h3 className="product-title">{product.title}</h3>
                    <p className="product-price">{product.price?.toLocaleString('vi-VN')}₫</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
