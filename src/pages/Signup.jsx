import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

export default function Signup() {
  const [form, setForm] = useState({ full_name: '', username: '', email: '', password: '', university: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await API.post('/users/signup', form);
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed.');
    }
  };

  return (
    <div style={s.page}>
      <div style={s.box}>
        <h1 style={s.brand}>campusmarket</h1>
        <h2 style={s.heading}>Create Account</h2>
        {error && <p style={s.error}>{error}</p>}
        <form onSubmit={handleSubmit} style={s.form}>
          {[
            ['full_name', 'Full Name *', 'text'],
            ['username', 'Username *', 'text'],
            ['email', 'University Email *', 'email'],
            ['password', 'Password *', 'password'],
            ['university', 'University Name', 'text'],
          ].map(([key, placeholder, type]) => (
            <input key={key} type={type} placeholder={placeholder} value={form[key]}
              onChange={e => setForm({ ...form, [key]: e.target.value })} style={s.input}
              required={placeholder.includes('*')} />
          ))}
          <button type="submit" style={s.btn}>Create Account</button>
        </form>
        <p style={s.foot}>Already have an account? <Link to="/login" style={{ color: 'var(--accent)' }}>Sign in</Link></p>
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 0' },
  box: { width: 400, padding: '40px 36px', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'var(--surface)' },
  brand: { fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, color: 'var(--accent)', marginBottom: 20 },
  heading: { fontSize: 18, fontWeight: 600, marginBottom: 18 },
  form: { display: 'flex', flexDirection: 'column', gap: 12 },
  input: { padding: '11px 14px', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 14, outline: 'none' },
  btn: { padding: '12px', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 700, marginTop: 4 },
  error: { color: 'var(--red)', fontSize: 13, marginBottom: 8 },
  foot: { color: 'var(--muted)', fontSize: 13, marginTop: 18, textAlign: 'center' },
};