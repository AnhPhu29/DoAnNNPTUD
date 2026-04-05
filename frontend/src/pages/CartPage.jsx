import { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import toast from 'react-hot-toast';
import { ShoppingCart, Plus, Minus, Trash2, Package } from 'lucide-react';

const BASE_URL = 'http://localhost:3000/api/v1';

export default function CartPage() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState({});

  const fetchCart = async () => {
    try {
      const res = await api.get('/carts');
      // populate product info
      const populated = await Promise.all(
        (res.data?.products || []).map(async (item) => {
          try {
            const prod = await api.get(`/products/${item.product}`);
            return { ...item, productData: prod.data };
          } catch {
            return item;
          }
        })
      );
      setCart({ ...res.data, populatedProducts: populated });
    } catch { } finally { setLoading(false); }
  };

  useEffect(() => { fetchCart(); }, []);

  const setLoading1 = (id, val) => setActionLoading(prev => ({ ...prev, [id]: val }));

  const handleAdd = async (productId) => {
    setLoading1(productId + '_add', true);
    try {
      await api.post('/carts/add', { product: productId });
      toast.success('Đã tăng số lượng');
      fetchCart();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi');
    } finally { setLoading1(productId + '_add', false); }
  };

  const handleDecrease = async (productId) => {
    setLoading1(productId + '_dec', true);
    try {
      await api.post('/carts/decrease', { product: productId });
      toast.success('Đã giảm số lượng');
      fetchCart();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi');
    } finally { setLoading1(productId + '_dec', false); }
  };

  const handleRemove = async (productId) => {
    setLoading1(productId + '_rm', true);
    try {
      await api.post('/carts/remove', { product: productId });
      toast.success('Đã xóa khỏi giỏ');
      fetchCart();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi');
    } finally { setLoading1(productId + '_rm', false); }
  };

  const getImageUrl = (img) => {
    if (!img) return 'https://i.imgur.com/cHddUCu.jpeg';
    if (img.startsWith('http')) return img;
    return `${BASE_URL}/upload/${img}`;
  };

  const totalPrice = cart?.populatedProducts?.reduce((sum, item) => {
    return sum + (item.productData?.price || 0) * item.quantity;
  }, 0) || 0;

  if (loading) return (
    <div className="page-container">
      <div className="skeleton" style={{ height: '300px', borderRadius: '16px' }} />
    </div>
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title"><ShoppingCart size={28} /> Giỏ hàng</h1>
        <p className="page-subtitle">{cart?.populatedProducts?.length || 0} sản phẩm</p>
      </div>

      {!cart?.populatedProducts?.length ? (
        <div className="empty-state">
          <ShoppingCart size={60} />
          <h3>Giỏ hàng trống</h3>
          <p>Hãy thêm sản phẩm vào giỏ của bạn</p>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.populatedProducts.map(item => {
              const prod = item.productData;
              const pid = item.product;
              return (
                <div key={pid} className="cart-item">
                  <img
                    src={getImageUrl(prod?.images?.[0])}
                    alt={prod?.title}
                    className="cart-item-img"
                    onError={e => e.target.src = 'https://i.imgur.com/cHddUCu.jpeg'}
                  />
                  <div className="cart-item-info">
                    <h4 className="cart-item-title">{prod?.title || 'Sản phẩm'}</h4>
                    <p className="cart-item-price">{prod?.price?.toLocaleString('vi-VN')}₫</p>
                  </div>
                  <div className="cart-item-controls">
                    <button
                      id={`cart-dec-${pid}`}
                      className="qty-btn"
                      onClick={() => handleDecrease(pid)}
                      disabled={actionLoading[pid + '_dec']}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="qty-display">{item.quantity}</span>
                    <button
                      id={`cart-add-${pid}`}
                      className="qty-btn"
                      onClick={() => handleAdd(pid)}
                      disabled={actionLoading[pid + '_add']}
                    >
                      <Plus size={14} />
                    </button>
                    <button
                      id={`cart-rm-${pid}`}
                      className="qty-btn danger"
                      onClick={() => handleRemove(pid)}
                      disabled={actionLoading[pid + '_rm']}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="cart-item-subtotal">
                    {((prod?.price || 0) * item.quantity).toLocaleString('vi-VN')}₫
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-summary">
            <h3>Tổng đơn hàng</h3>
            <div className="summary-row">
              <span>Tạm tính:</span>
              <span>{totalPrice.toLocaleString('vi-VN')}₫</span>
            </div>
            <div className="summary-row">
              <span>Phí vận chuyển:</span>
              <span className="free-tag">Miễn phí</span>
            </div>
            <div className="summary-row total-row">
              <span>Tổng cộng:</span>
              <span>{totalPrice.toLocaleString('vi-VN')}₫</span>
            </div>
            <button id="checkout-btn" className="btn-primary full-width">
              Thanh toán
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
