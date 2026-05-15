import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, cartTotal, updateItem, removeItem } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) return (
    <div style={s.empty}>
      <p style={s.emptyIcon}>🛒</p>
      <h2 style={s.emptyTitle}>Your cart is empty</h2>
      <button onClick={() => navigate('/')} style={s.browseBtn}>Browse Listings</button>
    </div>
  );

  return (
    <div style={s.page}>
      <h1 style={s.heading}>Your Cart</h1>
      <div style={s.layout}>
        <div style={s.items}>
          {cart.map(item => (
            <div key={item.id} style={s.item}>
              <img src={item.image_url} alt={item.title} style={s.img}
                onError={e => { e.target.src = 'https://via.placeholder.com/80'; }} />
              <div style={s.itemInfo}>
                <p style={s.itemTitle}>{item.title}</p>
                <p style={s.itemSeller}>by @{item.seller_name}</p>
                {item.is_sold && <p style={{ color: 'var(--red)', fontSize: 12 }}>⚠️ This item was sold</p>}
              </div>
              <div style={s.itemActions}>
                <p style={s.itemPrice}>₹{parseFloat(item.price).toFixed(0)}</p>
                <select value={item.quantity} onChange={e => updateItem(item.id, Number(e.target.value))} style={s.qtySelect}>
                  {[...Array(Math.min(item.stock, 10))].map((_, i) => (
                    <option key={i+1} value={i+1}>{i+1}</option>
                  ))}
                </select>
                <button onClick={() => removeItem(item.id)} style={s.removeBtn}>Remove</button>
              </div>
            </div>
          ))}
        </div>
        <div style={s.summary}>
          <p style={s.summaryTitle}>Summary</p>
          <div style={s.row}><span>Subtotal</span><span>₹{cartTotal.toFixed(0)}</span></div>
          <div style={s.row}><span>Platform Fee</span><span style={{ color: 'var(--green)' }}>Free</span></div>
          <div style={{ ...s.row, borderTop: '1px solid var(--border)', paddingTop: 12, marginTop: 4, fontWeight: 700, fontSize: 17 }}>
            <span>Total</span><span>₹{cartTotal.toFixed(0)}</span>
          </div>
          <button onClick={() => navigate('/checkout')} style={s.checkoutBtn}>Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
}

const s = {
  page: { maxWidth: 1060, margin: '0 auto', padding: '40px 28px 60px' },
  empty: { textAlign: 'center', maxWidth: 340, margin: '120px auto' },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyTitle: { fontFamily: 'var(--font-display)', fontSize: 24, marginBottom: 20 },
  browseBtn: { padding: '11px 28px', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, fontSize: 14 },
  heading: { fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, marginBottom: 28 },
  layout: { display: 'grid', gridTemplateColumns: '1fr 300px', gap: 40, alignItems: 'start' },
  items: { display: 'flex', flexDirection: 'column', gap: 0 },
  item: { display: 'flex', gap: 16, padding: '18px 0', borderBottom: '1px solid var(--border)', alignItems: 'center' },
  img: { width: 80, height: 80, objectFit: 'cover', borderRadius: 8, background: 'var(--surface2)', flexShrink: 0 },
  itemInfo: { flex: 1 },
  itemTitle: { fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 2 },
  itemSeller: { color: 'var(--muted)', fontSize: 12 },
  itemActions: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 },
  itemPrice: { fontWeight: 700, color: 'var(--green)', fontSize: 16 },
  qtySelect: { padding: '5px 8px', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', fontSize: 13 },
  removeBtn: { background: 'none', border: 'none', color: 'var(--muted)', fontSize: 12, textDecoration: 'underline' },
  summary: { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 22 },
  summaryTitle: { fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 16 },
  row: { display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 10 },
  checkoutBtn: { width: '100%', marginTop: 18, padding: '13px', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, fontSize: 14 },
};