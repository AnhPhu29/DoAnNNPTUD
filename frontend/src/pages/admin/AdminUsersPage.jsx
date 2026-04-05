import { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import toast from 'react-hot-toast';
import { Users, Plus, Pencil, Trash2, X, Save, Search } from 'lucide-react';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null); // {type: 'create'|'edit', data?: user}
  const [form, setForm] = useState({ username: '', password: '', email: '', role: '' });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [uRes, rRes] = await Promise.all([api.get('/users'), api.get('/roles')]);
      setUsers(uRes.data);
      setRoles(rRes.data);
    } catch {} finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const openCreate = () => {
    setForm({ username: '', password: '', email: '', role: roles[0]?._id || '' });
    setModal({ type: 'create' });
  };

  const openEdit = (user) => {
    setForm({ fullName: user.fullName || '', role: user.role?._id || user.role || '', status: user.status });
    setModal({ type: 'edit', data: user });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/users', form);
      toast.success('Tạo người dùng thành công!');
      setModal(null);
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi tạo người dùng');
    }
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/users/${modal.data._id}`, form);
      toast.success('Cập nhật thành công!');
      setModal(null);
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi cập nhật');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Bạn có chắc muốn xóa người dùng này?')) return;
    try {
      await api.delete(`/users/${id}`);
      toast.success('Đã xóa người dùng!');
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Lỗi xóa');
    }
  };

  const filtered = users.filter(u =>
    u.username?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title"><Users size={28} /> Quản lý Người dùng</h1>
        <button id="create-user-btn" className="btn-primary" onClick={openCreate}>
          <Plus size={16} /> Thêm người dùng
        </button>
      </div>

      <div className="filter-bar">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            id="user-search"
            type="text"
            placeholder="Tìm theo tên hoặc email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="skeleton" style={{ height: '300px', borderRadius: '12px' }} />
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Avatar</th>
                <th>Username</th>
                <th>Email</th>
                <th>Họ tên</th>
                <th>Quyền</th>
                <th>Trạng thái</th>
                <th>Login</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u._id}>
                  <td>
                    <img
                      src={u.avatarUrl || 'https://i.sstatic.net/l60Hf.png'}
                      alt={u.username}
                      className="table-avatar"
                      onError={e => e.target.src = 'https://i.sstatic.net/l60Hf.png'}
                    />
                  </td>
                  <td><strong>{u.username}</strong></td>
                  <td>{u.email}</td>
                  <td>{u.fullName || '—'}</td>
                  <td><span className="badge badge-role">{u.role?.name || '—'}</span></td>
                  <td>
                    <span className={`status-badge ${u.status ? 'active' : 'inactive'}`}>
                      {u.status ? 'Hoạt động' : 'Chờ'}
                    </span>
                  </td>
                  <td>{u.loginCount}</td>
                  <td>
                    <div className="table-actions">
                      <button id={`edit-user-${u._id}`} className="icon-btn" onClick={() => openEdit(u)} title="Chỉnh sửa">
                        <Pencil size={15} />
                      </button>
                      <button id={`delete-user-${u._id}`} className="icon-btn danger" onClick={() => handleDelete(u._id)} title="Xóa">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="empty-state"><Users size={40} /><h3>Không tìm thấy</h3></div>
          )}
        </div>
      )}

      {/* Modal */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{modal.type === 'create' ? 'Thêm người dùng' : 'Chỉnh sửa người dùng'}</h2>
              <button className="modal-close" onClick={() => setModal(null)}><X size={20} /></button>
            </div>
            <form onSubmit={modal.type === 'create' ? handleCreate : handleEdit} className="modal-form">
              {modal.type === 'create' ? (
                <>
                  <div className="form-group">
                    <label htmlFor="m-username">Username</label>
                    <input id="m-username" type="text" value={form.username} onChange={e => setForm({...form, username: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="m-email">Email</label>
                    <input id="m-email" type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="m-password">Password</label>
                    <input id="m-password" type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="m-role">Quyền</label>
                    <select id="m-role" value={form.role} onChange={e => setForm({...form, role: e.target.value})}>
                      {roles.map(r => <option key={r._id} value={r._id}>{r.name}</option>)}
                    </select>
                  </div>
                </>
              ) : (
                <>
                  <div className="form-group">
                    <label htmlFor="m-fullname">Họ tên</label>
                    <input id="m-fullname" type="text" value={form.fullName || ''} onChange={e => setForm({...form, fullName: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="m-edit-role">Quyền</label>
                    <select id="m-edit-role" value={form.role} onChange={e => setForm({...form, role: e.target.value})}>
                      {roles.map(r => <option key={r._id} value={r._id}>{r.name}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="m-status">Trạng thái</label>
                    <select id="m-status" value={form.status} onChange={e => setForm({...form, status: e.target.value === 'true'})}>
                      <option value="true">Hoạt động</option>
                      <option value="false">Chờ</option>
                    </select>
                  </div>
                </>
              )}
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
