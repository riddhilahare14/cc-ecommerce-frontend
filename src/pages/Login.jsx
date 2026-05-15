import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await API.post('/users/login', form);
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.');
    }
  };

  return (
    <div style={s.page}>
      <div style={s.box}>
        <h1 style={s.brand}>campusmarket</h1>
        <p style={s.sub}>Buy and sell within your campus community.</p>
        <h2 style={s.heading}>Sign In</h2>
        {error && <p style={s.error}>{error}</p>}
        <form onSubmit={handleSubmit} style={s.form}>
          <input placeholder="Username" value={form.username}
            onChange={e => setForm({ ...form, username: e.target.value })} style={s.input} />
          <input placeholder="Password" type="password" value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })} style={s.input} />
          <button type="submit" style={s.btn}>Sign In</button>
        </form>
        <p style={s.foot}>New here? <Link to="/signup" style={{ color: 'var(--accent)' }}>Create account</Link></p>
        <p style={s.hint}>Demo: username <strong>demostudent</strong> / password <strong>password123</strong></p>
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  box: { width: 400, padding: '44px 36px', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'var(--surface)' },
  brand: { fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, color: 'var(--accent)', marginBottom: 6 },
  sub: { color: 'var(--muted)', fontSize: 13, marginBottom: 28 },
  heading: { fontSize: 18, fontWeight: 600, marginBottom: 18 },
  form: { display: 'flex', flexDirection: 'column', gap: 12 },
  input: { padding: '11px 14px', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 14, outline: 'none' },
  btn: { padding: '12px', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 700, marginTop: 4 },
  error: { color: 'var(--red)', fontSize: 13, marginBottom: 8 },
  foot: { color: 'var(--muted)', fontSize: 13, marginTop: 18, textAlign: 'center' },
  hint: { color: 'var(--muted)', fontSize: 12, marginTop: 10, textAlign: 'center', opacity: 0.7 },
};