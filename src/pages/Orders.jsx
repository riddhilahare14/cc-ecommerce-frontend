import { useEffect, useState } from 'react';
import API from '../api/axios';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  useEffect(() => { API.get('/orders').then(r => setOrders(r.data)).catch(() => {}); }, []);
  const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });

  return (
    <div style={s.page}>
      <h1 style={s.heading}>Order History</h1>
      {orders.length === 0 && <p style={{ color: 'var(--muted)' }}>No orders yet.</p>}
      {orders.map(order => (
        <div key={order.id} style={s.order}>
          <div style={s.orderHeader}>
            <div>
              <p style={s.orderId}>Order #{order.id}</p>
              <p style={s.orderDate}>{fmt(order.created_at)} · {order.delivery_method}</p>
              {order.meetup_location && <p style={s.location}>📍 {order.meetup_location}</p>}
            </div>
            <div style={s.right}>
              <span style={s.status}>{order.status}</span>
              <p style={s.total}>₹{parseFloat(order.total).toFixed(0)}</p>
            </div>
          </div>
          <div style={s.items}>
            {order.items.map(item => (
              <div key={item.id} style={s.item}>
                <img src={item.image_url} alt={item.title} style={s.img}
                  onError={e => { e.target.src = 'https://via.placeholder.com/56'; }} />
                <div>
                  <p style={s.itemTitle}>{item.title}</p>
                  <p style={s.itemMeta}>from @{item.seller_name} · Qty {item.quantity} · ₹{parseFloat(item.price_at_purchase).toFixed(0)} each</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const s = {
  page: { maxWidth: 760, margin: '0 auto', padding: '40px 28px 60px' },
  heading: { fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, marginBottom: 28 },
  order: { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 22, marginBottom: 18 },
  orderHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: 16 },
  orderId: { fontWeight: 700, fontSize: 15, marginBottom: 2 },
  orderDate: { color: 'var(--muted)', fontSize: 13 },
  location: { color: 'var(--muted)', fontSize: 12, marginTop: 4 },
  right: { textAlign: 'right' },
  status: { fontSize: 11, background: 'var(--green)22', color: 'var(--green)', padding: '3px 10px', borderRadius: 6, fontWeight: 600, display: 'inline-block', marginBottom: 4 },
  total: { fontWeight: 700, fontSize: 18, color: 'var(--green)' },
  items: { display: 'flex', flexDirection: 'column', gap: 12 },
  item: { display: 'flex', gap: 12, alignItems: 'center' },
  img: { width: 52, height: 52, objectFit: 'cover', borderRadius: 6, background: 'var(--surface2)', flexShrink: 0 },
  itemTitle: { fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, marginBottom: 2 },
  itemMeta: { color: 'var(--muted)', fontSize: 12 },
};