import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useCart } from '../context/CartContext';

export default function Saved() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const fetch = async () => {
    const res = await API.get('/saved');
    setItems(res.data);
  };
  useEffect(() => { fetch(); }, []);

  const handleUnsave = async (product_id) => {
    await API.post('/saved/toggle', { product_id });
    fetch();
  };

  return (
    <div style={s.page}>
      <h1 style={s.heading}>Saved Items</h1>
      {items.length === 0 && <p style={{ color: 'var(--muted)' }}>No saved items yet. Browse and bookmark listings!</p>}
      <div style={s.grid}>
        {items.map(item => (
          <div key={item.id} style={s.card} onClick={() => navigate(`/product/${item.product_id}`)}>
            <img src={item.image_url} alt={item.title} style={s.img}
              onError={e => { e.target.src = 'https://via.placeholder.com/300'; }} />
            <div style={s.body}>
              <p style={s.title}>{item.title}</p>
              <p style={s.seller}>by @{item.seller_name}</p>
              <p style={s.price}>₹{parseFloat(item.price).toFixed(0)}</p>
              {item.is_sold && <p style={{ color: 'var(--red)', fontSize: 12, marginTop: 4 }}>Sold</p>}
              <div style={s.actions}>
                <button onClick={e => { e.stopPropagation(); handleUnsave(item.product_id); }} style={s.unsaveBtn}>🗑 Remove</button>
                {!item.is_sold && (
                  <button onClick={e => { e.stopPropagation(); addToCart(item.product_id, 1); }} style={s.cartBtn}>+ Cart</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const s = {
  page: { maxWidth: 1100, margin: '0 auto', padding: '40px 28px 60px' },
  heading: { fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, marginBottom: 28 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20 },
  card: { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden', cursor: 'pointer' },
  img: { width: '100%', height: 160, objectFit: 'cover', background: 'var(--surface2)' },
  body: { padding: '12px 14px 14px' },
  title: { fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
  seller: { color: 'var(--muted)', fontSize: 11, marginBottom: 6 },
  price: { fontWeight: 700, color: 'var(--green)', fontSize: 16, marginBottom: 10 },
  actions: { display: 'flex', gap: 8 },
  unsaveBtn: { fontSize: 12, background: 'transparent', border: '1px solid var(--border)', color: 'var(--muted)', padding: '5px 10px', borderRadius: 6 },
  cartBtn: { fontSize: 12, background: 'var(--accent)', color: '#fff', border: 'none', padding: '5px 12px', borderRadius: 6, fontWeight: 600 },
};