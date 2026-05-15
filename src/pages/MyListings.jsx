import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

const conditionColors = { new: '#34d399', 'like-new': '#60a5fa', good: '#fbbf24', fair: '#f97316' };

export default function MyListings() {
  const [listings, setListings] = useState([]);
  const navigate = useNavigate();

  const fetch = async () => {
    const res = await API.get('/products/mine');
    setListings(res.data);
  };
  useEffect(() => { fetch(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this listing?')) return;
    await API.delete(`/products/${id}`);
    fetch();
  };

  return (
    <div style={s.page}>
      <div style={s.header}>
        <h1 style={s.heading}>My Listings</h1>
        <button onClick={() => navigate('/listings/new')} style={s.newBtn}>+ New Listing</button>
      </div>
      {listings.length === 0 && <p style={{ color: 'var(--muted)' }}>You haven't listed anything yet.</p>}
      <div style={s.list}>
        {listings.map(l => (
          <div key={l.id} style={s.row}>
            <img src={l.image_url} alt={l.title} style={s.img}
              onError={e => { e.target.src = 'https://via.placeholder.com/80'; }} />
            <div style={s.info}>
              <p style={s.title}>{l.title}</p>
              <p style={s.meta}>{l.category_icon} {l.category_name} · <span style={{ color: conditionColors[l.condition] }}>{l.condition}</span> · Stock: {l.stock}</p>
              {l.is_sold && <span style={s.soldBadge}>Sold</span>}
            </div>
            <div style={s.actions}>
              <p style={s.price}>₹{parseFloat(l.price).toFixed(0)}</p>
              <button onClick={() => navigate(`/listings/edit/${l.id}`, { state: { listing: l } })} style={s.editBtn}>Edit</button>
              <button onClick={() => handleDelete(l.id)} style={s.deleteBtn}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const s = {
  page: { maxWidth: 800, margin: '0 auto', padding: '40px 28px 60px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 },
  heading: { fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800 },
  newBtn: { padding: '10px 22px', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, fontSize: 14 },
  list: { display: 'flex', flexDirection: 'column', gap: 0 },
  row: { display: 'flex', gap: 16, padding: '16px 0', borderBottom: '1px solid var(--border)', alignItems: 'center' },
  img: { width: 76, height: 76, objectFit: 'cover', borderRadius: 8, background: 'var(--surface2)', flexShrink: 0 },
  info: { flex: 1 },
  title: { fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 4 },
  meta: { color: 'var(--muted)', fontSize: 13 },
  soldBadge: { fontSize: 11, background: 'var(--red)22', color: 'var(--red)', padding: '2px 8px', borderRadius: 5, fontWeight: 600, marginTop: 4, display: 'inline-block' },
  actions: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 },
  price: { fontWeight: 700, color: 'var(--green)', fontSize: 16 },
  editBtn: { padding: '5px 14px', background: 'transparent', color: 'var(--accent)', border: '1px solid var(--accent)', borderRadius: 6, fontSize: 12, fontWeight: 600 },
  deleteBtn: { padding: '5px 14px', background: 'transparent', color: 'var(--red)', border: '1px solid var(--red)', borderRadius: 6, fontSize: 12, fontWeight: 600 },
};