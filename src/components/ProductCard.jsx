import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import API from '../api/axios';

const conditionColors = { new: '#34d399', 'like-new': '#60a5fa', good: '#fbbf24', fair: '#f97316' };
const conditionLabels = { new: 'New', 'like-new': 'Like New', good: 'Good', fair: 'Fair' };

export default function ProductCard({ product, onSaveToggle }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAdd = async (e) => {
    e.stopPropagation();
    try { await addToCart(product.id, 1); } catch {}
  };

  const handleSave = async (e) => {
    e.stopPropagation();
    try {
      await API.post('/saved/toggle', { product_id: product.id });
      if (onSaveToggle) onSaveToggle();
    } catch {}
  };

  return (
    <div onClick={() => navigate(`/product/${product.id}`)} style={s.card}>
      <div style={s.imgWrap}>
        <img src={product.image_url} alt={product.title} style={s.img}
          onError={e => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }} />
        <div style={s.topRow}>
          <span style={{ ...s.condBadge, background: conditionColors[product.condition] + '22', color: conditionColors[product.condition], border: `1px solid ${conditionColors[product.condition]}44` }}>
            {conditionLabels[product.condition]}
          </span>
          {product.is_negotiable && <span style={s.negoBadge}>Negotiable</span>}
        </div>
        <button onClick={handleSave} style={s.saveBtn}>🔖</button>
      </div>
      <div style={s.body}>
        <p style={s.cat}>{product.category_icon} {product.category_name}</p>
        <h3 style={s.title}>{product.title}</h3>
        <p style={s.seller}>by @{product.seller_name} · {product.seller_university}</p>
        <div style={s.footer}>
          <div>
            <span style={s.price}>₹{parseFloat(product.price).toFixed(0)}</span>
            {product.avg_rating > 0 && <span style={s.rating}>⭐ {product.avg_rating}</span>}
          </div>
          <button onClick={handleAdd} disabled={product.is_sold} style={{ ...s.addBtn, opacity: product.is_sold ? 0.4 : 1 }}>
            {product.is_sold ? 'Sold' : '+ Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

const s = {
  card: { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.18s, box-shadow 0.18s' },
  imgWrap: { position: 'relative', paddingTop: '72%', background: 'var(--surface2)', overflow: 'hidden' },
  img: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' },
  topRow: { position: 'absolute', top: 10, left: 10, display: 'flex', gap: 6 },
  condBadge: { fontSize: 11, padding: '3px 8px', borderRadius: 6, fontWeight: 600 },
  negoBadge: { fontSize: 11, padding: '3px 8px', borderRadius: 6, background: '#7c6af722', color: 'var(--accent)', border: '1px solid #7c6af744', fontWeight: 600 },
  saveBtn: { position: 'absolute', top: 10, right: 10, background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: 6, padding: '4px 8px', fontSize: 14, cursor: 'pointer' },
  body: { padding: '12px 14px 14px' },
  cat: { fontSize: 11, color: 'var(--muted)', marginBottom: 4 },
  title: { fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, marginBottom: 4, lineHeight: 1.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
  seller: { fontSize: 11, color: 'var(--muted)', marginBottom: 10 },
  footer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 17, fontWeight: 700, color: 'var(--green)' },
  rating: { fontSize: 12, color: 'var(--muted)', marginLeft: 8 },
  addBtn: { background: 'var(--accent)', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: 8, fontSize: 12, fontWeight: 600 },
};