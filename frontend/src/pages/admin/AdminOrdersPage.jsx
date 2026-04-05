import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Package, Trash2, Tag, Loader } from 'lucide-react';

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await axios.get('http://localhost:3000/api/v1/orders', {
                withCredentials: true
            });
            setOrders(res.data);
            setLoading(false);
        } catch (error) {
            toast.error('Lỗi khi tải danh sách đơn hàng');
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex-center" style={{ height: '50vh' }}>
                <Loader className="spinner" size={40} />
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2><Package style={{ display: 'inline', marginRight: '8px' }} /> Quản lý Đơn hàng</h2>
            </div>
            
            <div className="card" style={{ padding: '1rem', overflowX: 'auto' }}>
                {orders.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#64748b', padding: '2rem' }}>Chưa có đơn hàng nào.</p>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b' }}>
                                <th style={{ padding: '1rem' }}>ID Đơn hàng</th>
                                <th style={{ padding: '1rem' }}>Người dùng</th>
                                <th style={{ padding: '1rem' }}>Tổng tiền</th>
                                <th style={{ padding: '1rem' }}>Trạng thái</th>
                                <th style={{ padding: '1rem' }}>Ngày tạo</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(order => (
                                <tr key={order._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                    <td style={{ padding: '1rem', fontWeight: '500' }}>#{order._id.substring(0, 8)}</td>
                                    <td style={{ padding: '1rem' }}>{order.user?.username || 'Khách'}</td>
                                    <td style={{ padding: '1rem', color: '#10b981', fontWeight: '600' }}>
                                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.totalAmount)}
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{ 
                                            padding: '4px 8px', 
                                            borderRadius: '9999px', 
                                            fontSize: '12px',
                                            backgroundColor: order.status === 'pending' ? '#fef3c7' : '#d1fae5',
                                            color: order.status === 'pending' ? '#d97706' : '#059669'
                                        }}>
                                            {order.status === 'pending' ? 'Chờ xử lý' : order.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem', color: '#64748b' }}>
                                        {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
