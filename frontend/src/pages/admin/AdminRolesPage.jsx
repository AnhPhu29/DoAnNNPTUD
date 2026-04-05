import { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import toast from 'react-hot-toast';
import { LayoutDashboard, Plus, Pencil, Trash2, X, Save } from 'lucide-react';

export default function AdminRolesPage() {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ name: '', description: '' });

  const fetchRoles = async () => {
    setLoading(true);
    try {
      const res = await api.get('/roles');
      setRoles(res.data);
    } catch {} finally { setLoading(false); }
  };

  useEffect(() => { fetchRoles(); }, []);

  const openCreate = () => {
    setForm({ name: '', description: '' });
    setModal({ type: 'create' });
  };

  const openEdit = (role) => {
    setForm({ name: role.name, description: role.description || '' });
    setModal({ type: 'edit', data: role });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/roles', form);
      toast.success('Tạo quyền thành công!');
      setModal(null);
      fetchRoles();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi tạo quyền');
    }
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/roles/${modal.data._id}`, form);
      toast.success('Cập nhật thành công!');
      setModal(null);
      fetchRoles();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi cập nhật');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Bạn có chắc muốn xóa quyền này?')) return;
    try {
      await api.delete(`/roles/${id}`);
      toast.success('Đã xóa quyền!');
      fetchRoles();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi xóa');
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title"><LayoutDashboard size={28} /> Quản lý Quyền</h1>
        <button id="create-role-btn" className="btn-primary" onClick={openCreate}>
          <Plus size={16} /> Thêm quyền
        </button>
      </div>

      {loading ? (
        <div className="skeleton" style={{ height: '200px', borderRadius: '12px' }} />
      ) : (
        <div className="roles-grid">
          {roles.map(role => (
            <div key={role._id} className="role-card">
              <div className="role-icon">
                <LayoutDashboard size={24} />
              </div>
              <div className="role-info">
                <h3 className="role-name">{role.name}</h3>
                <p className="role-desc">{role.description || 'Không có mô tả'}</p>
              </div>
              <div className="role-actions">
                <button id={`edit-role-${role._id}`} className="icon-btn" onClick={() => openEdit(role)}>
                  <Pencil size={15} />
                </button>
                <button id={`delete-role-${role._id}`} className="icon-btn danger" onClick={() => handleDelete(role._id)}>
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
          {roles.length === 0 && (
            <div className="empty-state"><LayoutDashboard size={40} /><h3>Chưa có quyền nào</h3></div>
          )}
        </div>
      )}

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{modal.type === 'create' ? 'Thêm quyền' : 'Chỉnh sửa quyền'}</h2>
              <button className="modal-close" onClick={() => setModal(null)}><X size={20} /></button>
            </div>
            <form onSubmit={modal.type === 'create' ? handleCreate : handleEdit} className="modal-form">
              <div className="form-group">
                <label htmlFor="role-name">Tên quyền</label>
                <input
                  id="role-name"
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="VD: ADMIN, USER, MODERATOR"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="role-description">Mô tả</label>
                <textarea
                  id="role-description"
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  placeholder="Mô tả quyền..."
                  rows={3}
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-outline" onClick={() => setModal(null)}>Hủy</button>
                <button type="submit" className="btn-primary"><Save size={16} /> Lưu</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
