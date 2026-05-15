import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import API from '../api/axios';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const [form, setForm] = useState({ delivery_method: 'meetup', meetup_location: '' });
  const [placed, setPlaced] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleOrder = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await API.post('/orders', form);
      await clearCart();
      setPlaced(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order.');
    }
  };

  if (placed) return (
    <div style={s.success}>
      <p style={s.checkmark}>✓</p>
      <h2 style={s.successTitle}>Order Confirmed!</h2>
      <p style={s.successSub}>Connect with the seller(s) to arrange meetup or delivery.</p>
      <button onClick={() => navigate('/orders')} style={s.btn}>View Orders</button>
    </div>
  );

  return (
    <div style={s.page}>
      <h1 style={s.heading}>Checkout</h1>
      <div style={s.layout}>
        <form onSubmit={handleOrder} style={s.form}>
          <p style={s.sectionLabel}>Delivery Method</p>
          <div style={s.radioGroup}>
            {[['meetup', '🤝 Campus Meetup'], ['delivery', '📦 Delivery']].map(([val, label]) => (
              <label key={val} style={{ ...s.radioLabel, background: form.delivery_method === val ? 'var(--surface2)' : 'var(--surface)', borderColor: form.delivery_method === val ? 'var(--accent)' : 'var(--border)' }}>
                <input type="radio" value={val} checked={form.delivery_method === val}
                  onChange={() => setForm({ ...form, delivery_method: val })} style={{ marginRight: 8 }} />
                {label}
              </label>
            ))}
          </div>
          <p style={s.sectionLabel}>Meetup Location / Delivery Address</p>
          <textarea placeholder="e.g. Library entrance, Block C canteen, or full address..."
            value={form.meetup_location} onChange={e => setForm({ ...form, meetup_location: e.target.value })}
            style={s.textarea} required />
          {error && <p style={{ color: 'var(--red)', fontSize: 13 }}>{error}</p>}
          <button type="submit" style={s.placeBtn}>Place Order — ₹{cartTotal.toFixed(0)}</button>
        </form>
        <div style={s.summary}>
          <p style={s.sectionLabel}>Items</p>
          {cart.map(item => (
            <div key={item.id} style={s.summaryItem}>
              <span style={s.itemName}>{item.title} × {item.quantity}</span>
              <span style={{ color: 'var(--green)', fontWeight: 600 }}>₹{(item.price * item.quantity).toFixed(0)}</span>
            </div>
          ))}
          <div style={{ ...s.summaryItem, borderTop: '1px solid var(--border)', paddingTop: 12, marginTop: 4, fontWeight: 700 }}>
            <span>Total</span>
            <span style={{ color: 'var(--green)' }}>₹{cartTotal.toFixed(0)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const s = {
  page: { maxWidth: 860, margin: '0 auto', padding: '40px 28px 60px' },
  heading: { fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, marginBottom: 32 },
  layout: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 },
  form: { display: 'flex', flexDirection: 'column', gap: 14 },
  sectionLabel: { fontSize: 11, fontWeight: 600, color: 'var(--muted)', letterSpacing: 1.2, textTransform: 'uppercase' },
  radioGroup: { display: 'flex', gap: 12 },
  radioLabel: { flex: 1, border: '1px solid', borderRadius: 8, padding: '12px 14px', fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'all 0.2s' },
  textarea: { padding: '12px 14px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 14, minHeight: 100, resize: 'vertical', outline: 'none' },
  placeBtn: { padding: '13px', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, fontSize: 14 },
  summary: { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 22, alignSelf: 'start' },
  summaryItem: { display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 10 },
  itemName: { color: 'var(--muted)', maxWidth: '65%', fontSize: 13 },
  success: { maxWidth: 380, margin: '100px auto', textAlign: 'center' },
  checkmark: { fontSize: 52, color: 'var(--green)', marginBottom: 14 },
  successTitle: { fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, marginBottom: 10 },
  successSub: { color: 'var(--muted)', fontSize: 14, marginBottom: 28, lineHeight: 1.6 },
  btn: { padding: '11px 28px', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, fontSize: 14 },
};