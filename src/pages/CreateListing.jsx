import { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import API from '../api/axios';

const conditions = ['new', 'like-new', 'good', 'fair'];

export default function CreateListing() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', price: '', category_id: '', condition: 'good', stock: 1, image_url: '', is_negotiable: false, is_sold: false });
  const [error, setError] = useState('');

  useEffect(() => {
    API.get('/products/categories').then(r => setCategories(r.data));
    if (id && location.state?.listing) {
      const l = location.state.listing;
      setForm({ title: l.title, description: l.description, price: l.price, category_id: l.category_id || '', condition: l.condition, stock: l.stock, image_url: l.image_url || '', is_negotiable: l.is_negotiable, is_sold: l.is_sold });
    }
  }, [id, location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (id) { await API.put(`/products/${id}`, form); }
      else { await API.post('/products', form); }
      navigate('/listings');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save listing.');
    }
  };

  return (
    <div style={s.page}>
      <h1 style={s.heading}>{id ? 'Edit Listing' : 'New Listing'}</h1>
      {error && <p style={s.error}>{error}</p>}
      <form onSubmit={handleSubmit} style={s.form}>
        <div style={s.grid}>
          <div style={s.colFull}>
            <label style={s.label}>Title *</label>
            <input placeholder="e.g. Engineering Maths Textbook Vol. 2" value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })} style={s.input} required />
          </div>
          <div>
            <label style={s.label}>Price (₹) *</label>
            <input type="number" placeholder="0.00" value={form.price}
              onChange={e => setForm({ ...form, price: e.target.value })} style={s.input} required />
          </div>
          <div>
            <label style={s.label}>Stock / Quantity</label>
            <input type="number" min="0" value={form.stock}
              onChange={e => setForm({ ...form, stock: e.target.value })} style={s.input} />
          </div>
          <div>
            <label style={s.label}>Category</label>
            <select value={form.category_id} onChange={e => setForm({ ...form, category_id: e.target.value })} style={s.input}>
              <option value="">Select category</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
            </select>
          </div>
          <div>
            <label style={s.label}>Condition</label>
            <select value={form.condition} onChange={e => setForm({ ...form, condition: e.target.value })} style={s.input}>
              {conditions.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div style={s.colFull}>
            <label style={s.label}>Image URL</label>
            <input placeholder="https://..." value={form.image_url}
              onChange={e => setForm({ ...form, image_url: e.target.value })} style={s.input} />
          </div>
          <div style={s.colFull}>
            <label style={s.label}>Description</label>
            <textarea placeholder="Describe your item — condition details, edition, included extras..." value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })} style={s.textarea} />
          </div>
          <div style={s.colFull}>
            <label style={s.checkRow}>
              <input type="checkbox" checked={form.is_negotiable} onChange={e => setForm({ ...form, is_negotiable: e.target.checked })} />
              <span style={s.checkLabel}>Price is negotiable</span>
            </label>
            {id && (
              <label style={{ ...s.checkRow, marginTop: 10 }}>
                <input type="checkbox" checked={form.is_sold} onChange={e => setForm({ ...form, is_sold: e.target.checked })} />
                <span style={s.checkLabel}>Mark as sold</span>
              </label>
            )}
          </div>
        </div>
        <div style={s.btnRow}>
          <button type="button" onClick={() => navigate('/listings')} style={s.cancelBtn}>Cancel</button>
          <button type="submit" style={s.submitBtn}>{id ? 'Update Listing' : 'Publish Listing'}</button>
        </div>
      </form>
    </div>
  );
}

const s = {
  page: { maxWidth: 720, margin: '0 auto', padding: '40px 28px 60px' },
  heading: { fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, marginBottom: 28 },
  form: {},
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginBottom: 24 },
  colFull: { gridColumn: '1 / -1' },
  label: { display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--muted)', letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 6 },
  input: { width: '100%', padding: '11px 13px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 14, outline: 'none' },
  textarea: { width: '100%', padding: '12px 13px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 14, minHeight: 110, resize: 'vertical', outline: 'none' },
  checkRow: { display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' },
  checkLabel: { fontSize: 14, color: 'var(--muted)' },
  btnRow: { display: 'flex', justifyContent: 'flex-end', gap: 12 },
  cancelBtn: { padding: '11px 24px', background: 'transparent', color: 'var(--muted)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 14 },
  submitBtn: { padding: '11px 28px', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, fontSize: 14 },
  error: { color: 'var(--red)', fontSize: 13, marginBottom: 16 },
};