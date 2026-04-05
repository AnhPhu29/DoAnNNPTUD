import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Navbar from './components/Navbar';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CategoriesPage from './pages/CategoriesPage';
import CartPage from './pages/CartPage';
import MessagesPage from './pages/MessagesPage';
import ProfilePage from './pages/ProfilePage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminRolesPage from './pages/admin/AdminRolesPage';
import AdminUploadPage from './pages/admin/AdminUploadPage';
import AdminOrdersPage from './pages/admin/AdminOrdersPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1e293b',
              color: '#f1f5f9',
              border: '1px solid #334155',
              borderRadius: '12px',
              fontSize: '14px',
            },
          }}
        />
        <div className="app-wrapper">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/:id" element={<ProductDetailPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/categories/:id/products" element={<CategoriesPage />} />
              <Route
                path="/cart"
                element={<PrivateRoute><CartPage /></PrivateRoute>}
              />
              <Route
                path="/messages"
                element={<PrivateRoute><MessagesPage /></PrivateRoute>}
              />
              <Route
                path="/profile"
                element={<PrivateRoute><ProfilePage /></PrivateRoute>}
              />
              <Route
                path="/admin/users"
                element={<PrivateRoute roles={['ADMIN', 'MODERATOR']}><AdminUsersPage /></PrivateRoute>}
              />
              <Route
                path="/admin/roles"
                element={<PrivateRoute roles={['ADMIN']}><AdminRolesPage /></PrivateRoute>}
              />
              <Route
                path="/admin/upload"
                element={<PrivateRoute roles={['ADMIN', 'MODERATOR']}><AdminUploadPage /></PrivateRoute>}
              />
              <Route
                path="/admin/orders"
                element={<PrivateRoute roles={['ADMIN', 'MODERATOR']}><AdminOrdersPage /></PrivateRoute>}
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}
