import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  ShoppingBag, LayoutDashboard, Users, Tag, Package,
  ShoppingCart, MessageCircle, Upload, LogOut, User, ChevronDown, Menu, X
} from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success('Đã đăng xuất');
    navigate('/login');
  };

  const isAdmin = user?.role?.name === 'ADMIN' || user?.role?.name === 'MODERATOR';

  const publicLinks = [
    { to: '/products', label: 'Sản phẩm', icon: <Package size={16} /> },
    { to: '/categories', label: 'Danh mục', icon: <Tag size={16} /> },
  ];

  const authLinks = [
    { to: '/cart', label: 'Giỏ hàng', icon: <ShoppingCart size={16} /> },
    { to: '/messages', label: 'Tin nhắn', icon: <MessageCircle size={16} /> },
  ];

  const adminLinks = [
    { to: '/admin/users', label: 'Người dùng', icon: <Users size={16} /> },
    { to: '/admin/roles', label: 'Quyền', icon: <LayoutDashboard size={16} /> },
    { to: '/admin/upload', label: 'Upload', icon: <Upload size={16} /> },
    { to: '/admin/orders', label: 'Đơn hàng', icon: <Package size={16} /> },
  ];

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <ShoppingBag size={24} />
          <span>NNPTUD Store</span>
        </Link>

        <button className="navbar-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {publicLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`nav-link ${isActive(link.to) ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.icon} {link.label}
            </Link>
          ))}

          {user && authLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`nav-link ${isActive(link.to) ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.icon} {link.label}
            </Link>
          ))}

          {user && isAdmin && adminLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`nav-link nav-link-admin ${isActive(link.to) ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.icon} {link.label}
            </Link>
          ))}

          {user ? (
            <div className="nav-user-menu">
              <button className="nav-user-btn" onClick={() => setDropdownOpen(!dropdownOpen)}>
                <div className="nav-avatar">
                  <img
                    src={user.avatarUrl || 'https://i.sstatic.net/l60Hf.png'}
                    alt={user.username}
                    onError={e => e.target.src = 'https://i.sstatic.net/l60Hf.png'}
                  />
                </div>
                <span>{user.username}</span>
                <ChevronDown size={14} />
              </button>
              {dropdownOpen && (
                <div className="nav-dropdown">
                  <Link to="/profile" className="dropdown-item" onClick={() => { setDropdownOpen(false); setMenuOpen(false); }}>
                    <User size={14} /> Hồ sơ
                  </Link>
                  <button className="dropdown-item danger" onClick={handleLogout}>
                    <LogOut size={14} /> Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="nav-auth-btns">
              <Link to="/login" className="btn-outline-sm" onClick={() => setMenuOpen(false)}>Đăng nhập</Link>
              <Link to="/register" className="btn-primary-sm" onClick={() => setMenuOpen(false)}>Đăng ký</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
