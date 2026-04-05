import { useState } from 'react';
import api from '../../api/axiosConfig';
import toast from 'react-hot-toast';
import { Upload, ImageIcon, FileSpreadsheet, CheckCircle, XCircle, Loader } from 'lucide-react';

const BASE_URL = 'http://localhost:3000/api/v1';

export default function AdminUploadPage() {
  const [singleFile, setSingleFile] = useState(null);
  const [multiFiles, setMultiFiles] = useState([]);
  const [excelFile, setExcelFile] = useState(null);
  const [singleResult, setSingleResult] = useState(null);
  const [multiResult, setMultiResult] = useState(null);
  const [excelResult, setExcelResult] = useState(null);
  const [loading, setLoading] = useState({ single: false, multi: false, excel: false });

  const handleSingleUpload = async (e) => {
    e.preventDefault();
    if (!singleFile) return toast.error('Chọn file trước');
    setLoading(l => ({ ...l, single: true }));
    const formData = new FormData();
    formData.append('file', singleFile);
    try {
      const res = await api.post('/upload/an_image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setSingleResult(res.data);
      toast.success('Tải ảnh thành công!');
    } catch (err) {
      toast.error('Lỗi tải ảnh');
    } finally { setLoading(l => ({ ...l, single: false })); }
  };

  const handleMultiUpload = async (e) => {
    e.preventDefault();
    if (!multiFiles.length) return toast.error('Chọn file trước');
    setLoading(l => ({ ...l, multi: true }));
    const formData = new FormData();
    Array.from(multiFiles).forEach(f => formData.append('files', f));
    try {
      const res = await api.post('/upload/multiple_images', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMultiResult(res.data);
      toast.success(`Tải ${res.data.length} ảnh thành công!`);
    } catch {
      toast.error('Lỗi tải ảnh');
    } finally { setLoading(l => ({ ...l, multi: false })); }
  };

  const handleExcelUpload = async (e) => {
    e.preventDefault();
    if (!excelFile) return toast.error('Chọn file Excel trước');
    setLoading(l => ({ ...l, excel: true }));
    const formData = new FormData();
    formData.append('file', excelFile);
    try {
      const res = await api.post('/upload/excel', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setExcelResult(res.data);
      toast.success('Import Excel hoàn thành!');
    } catch {
      toast.error('Lỗi import Excel');
    } finally { setLoading(l => ({ ...l, excel: false })); }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title"><Upload size={28} /> Quản lý Upload</h1>
      </div>

      <div className="upload-grid">
        {/* Single Image Upload */}
        <div className="upload-card">
          <div className="upload-card-header">
            <ImageIcon size={22} />
            <h3>Tải một ảnh</h3>
          </div>
          <form onSubmit={handleSingleUpload}>
            <label htmlFor="single-image" className="upload-drop-zone">
              {singleFile ? (
                <div className="upload-preview">
                  <img src={URL.createObjectURL(singleFile)} alt="preview" className="upload-preview-img" />
                  <p>{singleFile.name}</p>
                </div>
              ) : (
                <>
                  <ImageIcon size={40} className="drop-icon" />
                  <p>Kéo thả hoặc click để chọn ảnh</p>
                  <span>PNG, JPG, JPEG (tối đa 5MB)</span>
                </>
              )}
              <input
                id="single-image"
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={e => setSingleFile(e.target.files[0])}
              />
            </label>
            <button id="upload-single-btn" type="submit" className="btn-primary full-width" disabled={loading.single}>
              {loading.single ? <><Loader size={16} className="spin" /> Đang tải...</> : <><Upload size={16} /> Tải lên</>}
            </button>
          </form>
          {singleResult && (
            <div className="upload-result">
              <CheckCircle size={16} className="text-success" />
              <a href={`${BASE_URL}/upload/${singleResult.filename}`} target="_blank" rel="noreferrer" className="result-link">
                {singleResult.filename}
              </a>
              <span className="result-size">({Math.round(singleResult.size / 1024)}KB)</span>
            </div>
          )}
        </div>

        {/* Multiple Images Upload */}
        <div className="upload-card">
          <div className="upload-card-header">
            <ImageIcon size={22} />
            <h3>Tải nhiều ảnh (tối đa 5)</h3>
          </div>
          <form onSubmit={handleMultiUpload}>
            <label htmlFor="multi-images" className="upload-drop-zone">
              {multiFiles.length > 0 ? (
                <div className="multi-preview">
                  {Array.from(multiFiles).map((f, i) => (
                    <img key={i} src={URL.createObjectURL(f)} alt={f.name} className="multi-preview-img" />
                  ))}
                </div>
              ) : (
                <>
                  <ImageIcon size={40} className="drop-icon" />
                  <p>Chọn nhiều ảnh một lúc</p>
                </>
              )}
              <input
                id="multi-images"
                type="file"
                accept="image/*"
                multiple
                style={{ display: 'none' }}
                onChange={e => setMultiFiles(e.target.files)}
              />
            </label>
            <button id="upload-multi-btn" type="submit" className="btn-primary full-width" disabled={loading.multi}>
              {loading.multi ? <><Loader size={16} className="spin" /> Đang tải...</> : <><Upload size={16} /> Tải lên ({multiFiles.length})</>}
            </button>
          </form>
          {multiResult && (
            <div className="upload-results-list">
              {multiResult.map((r, i) => (
                <div key={i} className="upload-result">
                  <CheckCircle size={14} className="text-success" />
                  <a href={`${BASE_URL}/upload/${r.filename}`} target="_blank" rel="noreferrer" className="result-link">{r.filename}</a>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Excel Import */}
        <div className="upload-card wide">
          <div className="upload-card-header">
            <FileSpreadsheet size={22} />
            <h3>Import sản phẩm từ Excel</h3>
          </div>
          <p className="upload-hint">
            File Excel cần các cột: <strong>SKU | Tên | Danh mục | Giá | Tồn kho</strong>
          </p>
          <form onSubmit={handleExcelUpload}>
            <label htmlFor="excel-file" className="upload-drop-zone">
              {excelFile ? (
                <div>
                  <FileSpreadsheet size={40} className="drop-icon text-success" />
                  <p>{excelFile.name}</p>
                </div>
              ) : (
                <>
                  <FileSpreadsheet size={40} className="drop-icon" />
                  <p>Chọn file Excel (.xlsx, .xls)</p>
                </>
              )}
              <input
                id="excel-file"
                type="file"
                accept=".xlsx,.xls"
                style={{ display: 'none' }}
                onChange={e => setExcelFile(e.target.files[0])}
              />
            </label>
            <button id="upload-excel-btn" type="submit" className="btn-primary full-width" disabled={loading.excel}>
              {loading.excel ? <><Loader size={16} className="spin" /> Đang import...</> : <><FileSpreadsheet size={16} /> Import Excel</>}
            </button>
          </form>
          {excelResult && (
            <div className="excel-results">
              <h4>Kết quả import ({excelResult.length} dòng):</h4>
              <div className="excel-result-list">
                {excelResult.map((item, i) => {
                  const key = Object.keys(item)[0];
                  const val = item[key];
                  const isSuccess = typeof val === 'object' && val !== null && !Array.isArray(val);
                  return (
                    <div key={i} className={`excel-result-row ${isSuccess ? 'success' : 'error'}`}>
                      {isSuccess ? <CheckCircle size={14} /> : <XCircle size={14} />}
                      <span>Dòng {key}: {isSuccess ? (val.product?.title || JSON.stringify(val)) : val}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
