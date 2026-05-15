import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const loc = useLocation();

  const active = (path) => loc.pathname === path;

  return (
    <nav style={s.nav}>
      <div style={s.inner}>
        <span style={s.brand} onClick={() => navigate('/')}>campusmarket</span>
        <div style={s.links}>
          {[['/', 'Browse'], ['/listings', 'My Listings'], ['/saved', 'Saved'], ['/orders', 'Orders']].map(([path, label]) => (
            <Link key={path} to={path} style={{ ...s.link, color: active(path) ? 'var(--text)' : 'var(--muted)', borderBottom: active(path) ? '2px solid var(--accent)' : '2px solid transparent' }}>
              {label}
            </Link>
          ))}
        </div>
        <div style={s.right}>
          <span style={s.uni}>{user?.university || user?.username}</span>
          <Link to="/listings/new" style={s.sellBtn}>+ Sell</Link>
          <Link to="/cart" style={s.cartBtn}>
            🛒 {cartCount > 0 && <span style={s.badge}>{cartCount}</span>}
          </Link>
          <button onClick={() => { logout(); navigate('/login'); }} style={s.logoutBtn}>Out</button>
        </div>
      </div>
    </nav>
  );
}

const s = {
  nav: { position: 'sticky', top: 0, zIndex: 100, background: 'rgba(13,15,20,0.92)', backdropFilter: 'blur(14px)', borderBottom: '1px solid var(--border)' },
  inner: { maxWidth: 1200, margin: '0 auto', padding: '0 28px', height: 58, display: 'flex', alignItems: 'center', gap: 36 },
  brand: { fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, letterSpacing: -0.5, cursor: 'pointer', color: 'var(--accent)', flexShrink: 0 },
  links: { display: 'flex', gap: 24, flex: 1 },
  link: { fontSize: 14, fontWeight: 500, paddingBottom: 2, transition: 'color 0.2s, border 0.2s' },
  right: { display: 'flex', alignItems: 'center', gap: 14 },
  uni: { fontSize: 12, color: 'var(--muted)', maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  sellBtn: { background: 'var(--accent)', color: '#fff', padding: '6px 16px', borderRadius: 20, fontSize: 13, fontWeight: 600 },
  cartBtn: { fontSize: 18, position: 'relative', display: 'flex', alignItems: 'center' },
  badge: { position: 'absolute', top: -6, right: -8, background: 'var(--red)', color: '#fff', borderRadius: '50%', width: 16, height: 16, fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 },
  logoutBtn: { background: 'none', border: '1px solid var(--border)', color: 'var(--muted)', padding: '5px 12px', borderRadius: 6, fontSize: 12 },
};