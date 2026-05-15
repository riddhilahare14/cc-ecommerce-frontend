import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useCart } from '../context/CartContext';
import ReviewSection from '../components/ReviewSection';

const conditionColors = { new: '#34d399', 'like-new': '#60a5fa', good: '#fbbf24', fair: '#f97316' };

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    API.get(`/products/${id}`).then(r => setProduct(r.data)).catch(() => navigate('/'));
  }, [id, navigate]);

  const handleAdd = async () => {
    try {
      await addToCart(product.id, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      alert(err.response?.data?.message || 'Could not add to cart.');
    }
  };

  if (!product) return <p style={{ padding: 60, color: 'var(--muted)' }}>Loading…</p>;

  return (
    <div style={s.page}>
      <button onClick={() => navigate(-1)} style={s.back}>← Back to Browse</button>
      <div style={s.layout}>
        <div style={s.imgWrap}>
          <img src={product.image_url} alt={product.title} style={s.img}
            onError={e => { e.target.src = 'https://via.placeholder.com/600x500?text=No+Image'; }} />
        </div>
        <div style={s.info}>
          <p style={s.cat}>{product.category_icon} {product.category_name}</p>
          <h1 style={s.title}>{product.title}</h1>
          <div style={s.metaRow}>
            <span style={{ ...s.condBadge, color: conditionColors[product.condition] }}>{product.condition}</span>
            {product.is_negotiable && <span style={s.negoBadge}>💬 Price Negotiable</span>}
            {product.avg_rating > 0 && <span style={s.rating}>⭐ {product.avg_rating} ({product.review_count})</span>}
          </div>
          <p style={s.price}>₹{parseFloat(product.price).toFixed(0)}</p>
          <p style={s.desc}>{product.description}</p>
          <div style={s.sellerCard}>
            <p style={s.sellerLabel}>Listed by</p>
            <p style={s.sellerName}>@{product.seller_name}</p>
            <p style={s.sellerUni}>{product.seller_university}</p>
          </div>
          <p style={s.stock}>{product.is_sold ? '🔴 Sold' : `🟢 ${product.stock} available`}</p>
          <button onClick={handleAdd} disabled={product.is_sold}
            style={{ ...s.addBtn, background: added ? '#34d399' : product.is_sold ? 'var(--border)' : 'var(--accent)' }}>
            {added ? '✓ Added to Cart!' : product.is_sold ? 'Sold Out' : 'Add to Cart'}
          </button>
        </div>
      </div>
      <ReviewSection productId={id} />
    </div>
  );
}

const s = {
  page: { maxWidth: 1060, margin: '0 auto', padding: '32px 28px 60px' },
  back: { background: 'none', border: 'none', color: 'var(--muted)', fontSize: 14, marginBottom: 28, padding: 0 },
  layout: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 52, alignItems: 'start' },
  imgWrap: { background: 'var(--surface2)', borderRadius: 'var(--radius)', overflow: 'hidden', border: '1px solid var(--border)' },
  img: { width: '100%', height: 420, objectFit: 'cover', display: 'block' },
  info: { paddingTop: 4 },
  cat: { fontSize: 13, color: 'var(--muted)', marginBottom: 8 },
  title: { fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 800, lineHeight: 1.2, marginBottom: 12 },
  metaRow: { display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 },
  condBadge: { fontSize: 12, fontWeight: 600 },
  negoBadge: { fontSize: 12, color: 'var(--accent)', fontWeight: 600 },
  rating: { fontSize: 13, color: 'var(--yellow)' },
  price: { fontSize: 32, fontWeight: 700, color: 'var(--green)', marginBottom: 16 },
  desc: { color: 'var(--muted)', fontSize: 15, lineHeight: 1.7, marginBottom: 20 },
  sellerCard: { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '12px 16px', marginBottom: 16 },
  sellerLabel: { fontSize: 11, color: 'var(--muted)', marginBottom: 2 },
  sellerName: { fontWeight: 700, color: 'var(--accent)', fontSize: 14 },
  sellerUni: { color: 'var(--muted)', fontSize: 12, marginTop: 2 },
  stock: { fontSize: 13, marginBottom: 18 },
  addBtn: { width: '100%', padding: '14px', color: '#fff', border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 700, transition: 'background 0.3s' },
};