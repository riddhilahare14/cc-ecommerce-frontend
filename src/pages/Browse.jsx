import { useEffect, useState } from 'react';
import API from '../api/axios';
import ProductCard from '../components/ProductCard';

const conditions = ['', 'new', 'like-new', 'good', 'fair'];
const conditionLabels = { '': 'All', 'new': 'New', 'like-new': 'Like New', 'good': 'Good', 'fair': 'Fair' };

export default function Browse() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({ category_id: '', search: '', condition: '', min_price: '', max_price: '' });

  const fetchProducts = async (f) => {
    const params = {};
    if (f.category_id) params.category_id = f.category_id;
    if (f.search) params.search = f.search;
    if (f.condition) params.condition = f.condition;
    if (f.min_price) params.min_price = f.min_price;
    if (f.max_price) params.max_price = f.max_price;
    const res = await API.get('/products', { params });
    setProducts(res.data);
  };

  useEffect(() => {
    API.get('/products/categories').then(r => setCategories(r.data));
    fetchProducts(filters);
  }, []);

  const update = (key, val) => {
    const newF = { ...filters, [key]: val };
    setFilters(newF);
    fetchProducts(newF);
  };

  return (
    <div style={s.page}>
      <div style={s.hero}>
        <h1 style={s.heroTitle}>Campus<br />Marketplace</h1>
        <p style={s.heroSub}>Buy and sell textbooks, gadgets, notes, and more with fellow students.</p>
      </div>
      <div style={s.layout}>
        <aside style={s.sidebar}>
          <p style={s.filterLabel}>Filter</p>
          <input placeholder="Search..." value={filters.search}
            onChange={e => update('search', e.target.value)} style={s.searchInput} />

          <p style={s.groupLabel}>Category</p>
          <button onClick={() => update('category_id', '')}
            style={{ ...s.catBtn, color: !filters.category_id ? 'var(--text)' : 'var(--muted)', fontWeight: !filters.category_id ? 600 : 400 }}>
            🏪 All
          </button>
          {categories.map(c => (
            <button key={c.id} onClick={() => update('category_id', c.id)}
              style={{ ...s.catBtn, color: filters.category_id == c.id ? 'var(--text)' : 'var(--muted)', fontWeight: filters.category_id == c.id ? 600 : 400 }}>
              {c.icon} {c.name}
            </button>
          ))}

          <p style={s.groupLabel}>Condition</p>
          {conditions.map(c => (
            <button key={c} onClick={() => update('condition', c)}
              style={{ ...s.catBtn, color: filters.condition === c ? 'var(--text)' : 'var(--muted)', fontWeight: filters.condition === c ? 600 : 400 }}>
              {conditionLabels[c]}
            </button>
          ))}

          <p style={s.groupLabel}>Price Range</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <input placeholder="Min" type="number" value={filters.min_price}
              onChange={e => update('min_price', e.target.value)} style={{ ...s.searchInput, width: '50%' }} />
            <input placeholder="Max" type="number" value={filters.max_price}
              onChange={e => update('max_price', e.target.value)} style={{ ...s.searchInput, width: '50%' }} />
          </div>
        </aside>

        <div style={s.main}>
          <p style={s.resultCount}>{products.length} listings found</p>
          {products.length === 0
            ? <p style={{ color: 'var(--muted)', marginTop: 40 }}>No listings found.</p>
            : <div style={s.grid}>
                {products.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
          }
        </div>
      </div>
    </div>
  );
}

const s = {
  page: { maxWidth: 1200, margin: '0 auto', padding: '0 28px 60px' },
  hero: { padding: '48px 0 36px', borderBottom: '1px solid var(--border)', marginBottom: 36 },
  heroTitle: { fontFamily: 'var(--font-display)', fontSize: 56, fontWeight: 800, lineHeight: 1, marginBottom: 10, letterSpacing: -1 },
  heroSub: { color: 'var(--muted)', fontSize: 15, maxWidth: 500 },
  layout: { display: 'flex', gap: 36 },
  sidebar: { width: 200, flexShrink: 0 },
  filterLabel: { fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 12 },
  searchInput: { width: '100%', padding: '9px 12px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 13, outline: 'none', marginBottom: 12 },
  groupLabel: { fontSize: 11, fontWeight: 600, color: 'var(--muted)', letterSpacing: 1, textTransform: 'uppercase', margin: '16px 0 8px' },
  catBtn: { background: 'none', border: 'none', display: 'block', width: '100%', textAlign: 'left', fontSize: 13, padding: '6px 4px', cursor: 'pointer', transition: 'color 0.15s', borderRadius: 6 },
  main: { flex: 1 },
  resultCount: { color: 'var(--muted)', fontSize: 13, marginBottom: 20 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20 },
};