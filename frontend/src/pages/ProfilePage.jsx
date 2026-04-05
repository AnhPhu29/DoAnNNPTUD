import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axiosConfig';
import toast from 'react-hot-toast';
import { User, Lock, Camera, Save } from 'lucide-react';

const BASE_URL = 'http://localhost:3000/api/v1';

export default function ProfilePage() {
  const { user, fetchMe } = useAuth();
  const [form, setForm] = useState({ fullName: user?.fullName || '', avatarUrl: user?.avatarUrl || '' });
  const [pwForm, setPwForm] = useState({ oldpassword: '', newpassword: '' });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [changingPw, setChangingPw] = useState(false);

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await api.post('/upload/an_image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      const filename = res.data.filename;
      const url = `${BASE_URL}/upload/${filename}`;
      setForm(prev => ({ ...prev, avatarUrl: url }));
      toast.success('Ảnh đã được tải lên!');
    } catch {
      toast.error('Lỗi khi tải ảnh');
    } finally { setUploading(false); }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put(`/users/${user._id}`, { fullName: form.fullName, avatarUrl: form.avatarUrl });
      await fetchMe();
      toast.success('Hồ sơ đã được cập nhật!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi cập nhật');
    } finally { setSaving(false); }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setChangingPw(true);
    try {
      await api.post('/auth/changepassword', pwForm);
      toast.success('Đổi mật khẩu thành công!');
      setPwForm({ oldpassword: '', newpassword: '' });
    } catch (err) {
      toast.error(err.response?.data || 'Mật khẩu cũ không đúng');
    } finally { setChangingPw(false); }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title"><User size={28} /> Hồ sơ của tôi</h1>
      </div>

      <div className="profile-layout">
        {/* Avatar & Basic Info */}
        <div className="profile-card">
          <div className="avatar-upload-section">
            <div className="profile-avatar-wrap">
              <img
                src={form.avatarUrl || 'https://i.sstatic.net/l60Hf.png'}
                alt={user?.username}
                className="profile-avatar"
                onError={e => e.target.src = 'https://i.sstatic.net/l60Hf.png'}
              />
              <label htmlFor="avatar-upload" className="avatar-upload-btn" title="Thay đổi ảnh">
                <Camera size={16} />
              </label>
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleAvatarUpload}
              />
            </div>
            {uploading && <p className="uploading-text">Đang tải ảnh...</p>}
            <h2 className="profile-username">{user?.username}</h2>
            <span className="profile-role-badge">{user?.role?.name || 'USER'}</span>
          </div>

          <div className="profile-meta">
            <div className="meta-row">
              <span className="meta-label">Email:</span>
              <span className="meta-value">{user?.email}</span>
            </div>
            <div className="meta-row">
              <span className="meta-label">Trạng thái:</span>
              <span className={`status-dot ${user?.status ? 'active' : 'inactive'}`}>
                {user?.status ? 'Hoạt động' : 'Chờ kích hoạt'}
              </span>
            </div>
            <div className="meta-row">
              <span className="meta-label">Đăng nhập:</span>
              <span className="meta-value">{user?.loginCount} lần</span>
            </div>
          </div>
        </div>

        <div className="profile-forms">
          {/* Edit Profile Form */}
          <div className="form-card">
            <h3 className="form-card-title"><User size={18} /> Chỉnh sửa thông tin</h3>
            <form onSubmit={handleSaveProfile}>
              <div className="form-group">
                <label htmlFor="profile-fullname">Họ tên đầy đủ</label>
                <input
                  id="profile-fullname"
                  type="text"
                  value={form.fullName}
                  onChange={e => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Nhập họ tên"
                />
              </div>
              <div className="form-group">
                <label htmlFor="profile-avatar-url">URL ảnh đại diện</label>
                <input
                  id="profile-avatar-url"
                  type="text"
                  value={form.avatarUrl}
                  onChange={e => setForm({ ...form, avatarUrl: e.target.value })}
                  placeholder="https://..."
                />
              </div>
              <button id="save-profile-btn" type="submit" className="btn-primary" disabled={saving}>
                <Save size={16} /> {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
              </button>
            </form>
          </div>

          {/* Change Password Form */}
          <div className="form-card">
            <h3 className="form-card-title"><Lock size={18} /> Đổi mật khẩu</h3>
            <form onSubmit={handleChangePassword}>
              <div className="form-group">
                <label htmlFor="old-password">Mật khẩu hiện tại</label>
                <input
                  id="old-password"
                  type="password"
                  value={pwForm.oldpassword}
                  onChange={e => setPwForm({ ...pwForm, oldpassword: e.target.value })}
                  placeholder="••••••••"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="new-password">Mật khẩu mới</label>
                <input
                  id="new-password"
                  type="password"
                  value={pwForm.newpassword}
                  onChange={e => setPwForm({ ...pwForm, newpassword: e.target.value })}
                  placeholder="••••••••"
                  required
                />
              </div>
              <button id="change-pw-btn" type="submit" className="btn-outline" disabled={changingPw}>
                <Lock size={16} /> {changingPw ? 'Đang đổi...' : 'Đổi mật khẩu'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
