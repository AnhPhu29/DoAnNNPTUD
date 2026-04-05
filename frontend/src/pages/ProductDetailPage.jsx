import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { ShoppingCart, ArrowLeft, Tag, Package, ImageIcon, Plus, Minus } from 'lucide-react';

const BASE_URL = 'http://localhost:3000/api/v1';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [selectedImg, setSelectedImg] = useState(0);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false));
  }, [id]);

  const getImageUrl = (img) => {
    if (!img) return 'https://i.imgur.com/cHddUCu.jpeg';
    if (img.startsWith('http')) return img;
    return `${BASE_URL}/upload/${img}`;
  };

  const handleAddToCart = async () => {
    if (!user) { toast.error('Vui lòng đăng nhập'); navigate('/login'); return; }
    setAdding(true);
    try {
      await api.post('/carts/add', { product: id });
      toast.success('Đã thêm vào giỏ hàng!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi khi thêm vào giỏ');
    } finally {
      setAdding(false);
    }
  };

  if (loading) return (
    <div className="page-container">
      <div className="skeleton" style={{ height: '400px', borderRadius: '16px' }} />
    </div>
  );
  if (!product) return null;

  const images = product.images?.length > 0 ? product.images : ['https://i.imgur.com/cHddUCu.jpeg'];

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Quay lại
      </button>

      <div className="product-detail-layout">
        {/* Images */}
        <div className="product-images">
          <div className="main-image-wrap">
            <img
              src={getImageUrl(images[selectedImg])}
              alt={product.title}
              className="main-image"
              onError={e => e.target.src = 'https://i.imgur.com/cHddUCu.jpeg'}
            />
          </div>
          {images.length > 1 && (
            <div className="image-thumbnails">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={getImageUrl(img)}
                  alt={`thumbnail ${i}`}
                  className={`thumbnail ${selectedImg === i ? 'active' : ''}`}
                  onClick={() => setSelectedImg(i)}
                  onError={e => e.target.src = 'https://i.imgur.com/cHddUCu.jpeg'}
                />
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="product-detail-info">
          <div className="product-badges">
            {product.sku && <span className="badge badge-sku">SKU: {product.sku}</span>}
            {product.category?.name && (
              <span className="badge badge-category">
                <Tag size={12} /> {product.category.name}
              </span>
            )}
          </div>
          <h1 className="detail-title">{product.title}</h1>
          <p className="detail-price">{product.price?.toLocaleString('vi-VN')}₫</p>
          <p className="detail-description">{product.description || 'Chưa có mô tả.'}</p>
          <div className="detail-meta">
            <span className="meta-item"><Package size={14} /> Còn hàng</span>
            <span className="meta-item"><ImageIcon size={14} /> {images.length} ảnh</span>
          </div>
          <button
            id={`add-to-cart-${id}`}
            className="btn-primary-lg"
            onClick={handleAddToCart}
            disabled={adding}
          >
            <ShoppingCart size={20} />
            {adding ? 'Đang thêm...' : 'Thêm vào giỏ hàng'}
          </button>
        </div>
      </div>
    </div>
  );
}
