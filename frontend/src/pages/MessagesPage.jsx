import { useState, useEffect, useRef } from 'react';
import api from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { MessageCircle, Send, Paperclip, ArrowLeft, User } from 'lucide-react';

const BASE_URL = 'http://localhost:3000/api/v1';

export default function MessagesPage() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [showNewChat, setShowNewChat] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchConversations();
    api.get('/users').then(res => setUsers(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const fetchConversations = async () => {
    try {
      const res = await api.get('/message');
      setConversations(res.data);
    } catch {} finally { setLoading(false); }
  };

  const openConversation = async (userId) => {
    setSelectedUser(userId);
    setShowNewChat(false);
    try {
      const res = await api.get(`/message/${userId}`);
      setMessages(res.data.reverse());
    } catch {}
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text && !file) return;
    setSending(true);
    try {
      const formData = new FormData();
      formData.append('to', selectedUser);
      if (file) {
        formData.append('file', file);
      } else {
        formData.append('text', text);
      }
      await api.post('/message', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setText('');
      setFile(null);
      const res = await api.get(`/message/${selectedUser}`);
      setMessages(res.data.reverse());
      fetchConversations();
    } catch (err) {
      toast.error(err.response?.data || 'Lỗi gửi tin nhắn');
    } finally { setSending(false); }
  };

  const getAvatarUrl = (u) => {
    if (u?.avatarUrl) return u.avatarUrl;
    return 'https://i.sstatic.net/l60Hf.png';
  };

  const getMessageContent = (msg) => {
    if (msg.messageContent?.type === 'file') {
      const filename = msg.messageContent.text?.split('\\').pop()?.split('/').pop();
      return (
        <a href={`${BASE_URL}/upload/${filename}`} target="_blank" rel="noreferrer" className="msg-file-link">
          <Paperclip size={14} /> {filename}
        </a>
      );
    }
    return msg.messageContent?.text;
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title"><MessageCircle size={28} /> Tin nhắn</h1>
      </div>

      <div className="messages-layout">
        {/* Sidebar */}
        <div className="messages-sidebar">
          <div className="sidebar-header">
            <h3>Cuộc trò chuyện</h3>
            <button id="new-chat-btn" className="btn-primary-sm" onClick={() => setShowNewChat(!showNewChat)}>
              + Mới
            </button>
          </div>

          {showNewChat && (
            <div className="new-chat-list">
              <p className="new-chat-label">Chọn người dùng:</p>
              {users.filter(u => u._id !== user?._id).map(u => (
                <div
                  key={u._id}
                  className="user-item"
                  onClick={() => openConversation(u._id)}
                >
                  <img src={getAvatarUrl(u)} alt={u.username} className="user-avatar-sm" />
                  <span>{u.username}</span>
                </div>
              ))}
            </div>
          )}

          {loading ? (
            <div className="skeleton-list">
              {[...Array(4)].map((_, i) => <div key={i} className="skeleton" style={{ height: '56px', borderRadius: '8px', marginBottom: '8px' }} />)}
            </div>
          ) : conversations.length === 0 ? (
            <p className="empty-conversations">Chưa có cuộc trò chuyện nào</p>
          ) : (
            conversations.map(conv => (
              <div
                key={conv.user}
                className={`conversation-item ${selectedUser === conv.user ? 'active' : ''}`}
                onClick={() => openConversation(conv.user)}
              >
                <div className="conv-avatar">
                  <User size={18} />
                </div>
                <div className="conv-info">
                  <span className="conv-username">{conv.user}</span>
                  <span className="conv-last-msg">
                    {conv.message?.messageContent?.type === 'file' ? '📎 File' : conv.message?.messageContent?.text}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Chat Area */}
        <div className="chat-area">
          {!selectedUser ? (
            <div className="no-chat-selected">
              <MessageCircle size={60} />
              <h3>Chọn cuộc trò chuyện</h3>
              <p>Hoặc bắt đầu trò chuyện mới</p>
            </div>
          ) : (
            <>
              <div className="chat-header">
                <button className="back-btn-sm" onClick={() => setSelectedUser(null)}>
                  <ArrowLeft size={16} />
                </button>
                <div className="chat-user-info">
                  <div className="chat-avatar"><User size={20} /></div>
                  <span>{selectedUser}</span>
                </div>
              </div>

              <div className="messages-list">
                {messages.map(msg => {
                  const isMe = msg.from?._id === user?._id || msg.from === user?._id;
                  return (
                    <div key={msg._id} className={`message-bubble-wrap ${isMe ? 'me' : 'other'}`}>
                      {!isMe && (
                        <img src={getAvatarUrl(msg.from)} alt="" className="bubble-avatar" />
                      )}
                      <div className={`message-bubble ${isMe ? 'bubble-me' : 'bubble-other'}`}>
                        {getMessageContent(msg)}
                        <span className="msg-time">
                          {new Date(msg.createdAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              <form className="chat-input-area" onSubmit={handleSend}>
                <label htmlFor="msg-file" className="file-attach-btn" title="Đính kèm file">
                  <Paperclip size={18} />
                  <input
                    id="msg-file"
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={e => { setFile(e.target.files[0]); setText(''); }}
                  />
                </label>
                {file ? (
                  <div className="file-preview">
                    📎 {file.name}
                    <button type="button" onClick={() => setFile(null)} className="remove-file">×</button>
                  </div>
                ) : (
                  <input
                    id="msg-input"
                    className="message-input"
                    type="text"
                    placeholder="Nhập tin nhắn..."
                    value={text}
                    onChange={e => setText(e.target.value)}
                  />
                )}
                <button id="send-btn" type="submit" className="send-btn" disabled={sending}>
                  <Send size={18} />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
