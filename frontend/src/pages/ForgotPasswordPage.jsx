import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axiosConfig';
import toast from 'react-hot-toast';
import { Mail, ShoppingBag, ArrowLeft } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/forgotpassword', { email });
      setSent(true);
      toast.success('Email khôi phục đã được gửi!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <ShoppingBag size={40} className="auth-logo" />
          <h1>Quên mật khẩu</h1>
          <p>Nhập email để nhận link khôi phục</p>
        </div>
        {sent ? (
          <div className="success-message">
            <p>✅ Email khôi phục đã được gửi. Vui lòng kiểm tra hộp thư.</p>
            <Link to="/login" className="btn-primary full-width" style={{ marginTop: '16px', display: 'block', textAlign: 'center' }}>
              Quay về đăng nhập
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="forgot-email">Email</label>
              <div className="input-wrapper">
                <Mail size={16} className="input-icon" />
                <input
                  id="forgot-email"
                  type="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <button type="submit" className="btn-primary full-width" disabled={loading}>
              {loading ? 'Đang gửi...' : 'Gửi email khôi phục'}
            </button>
          </form>
        )}
        <p className="auth-footer">
          <Link to="/login"><ArrowLeft size={14} /> Quay về đăng nhập</Link>
        </p>
      </div>
    </div>
  );
}
