import { useEffect, useState } from 'react';
import API from '../api/axios';

export default function ReviewSection({ productId }) {
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({ rating: 5, comment: '' });
  const [submitted, setSubmitted] = useState(false);

  const fetch = async () => {
    const res = await API.get(`/reviews/${productId}`);
    setReviews(res.data);
  };
  useEffect(() => { fetch(); }, [productId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post(`/reviews/${productId}`, form);
      setSubmitted(true);
      fetch();
    } catch {}
  };

  return (
    <div style={s.wrap}>
      <h3 style={s.heading}>Reviews ({reviews.length})</h3>
      {!submitted && (
        <form onSubmit={handleSubmit} style={s.form}>
          <div style={s.stars}>
            {[1,2,3,4,5].map(n => (
              <span key={n} onClick={() => setForm({ ...form, rating: n })}
                style={{ ...s.star, color: n <= form.rating ? '#fbbf24' : 'var(--border)', cursor: 'pointer' }}>★</span>
            ))}
          </div>
          <textarea placeholder="Leave a review..." value={form.comment}
            onChange={e => setForm({ ...form, comment: e.target.value })} style={s.textarea} />
          <button type="submit" style={s.submitBtn}>Submit Review</button>
        </form>
      )}
      <div style={s.list}>
        {reviews.length === 0 && <p style={{ color: 'var(--muted)', fontSize: 14 }}>No reviews yet.</p>}
        {reviews.map(r => (
          <div key={r.id} style={s.review}>
            <div style={s.reviewHeader}>
              <span style={s.reviewer}>@{r.reviewer_name}</span>
              <span style={s.stars2}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
            </div>
            {r.comment && <p style={s.comment}>{r.comment}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

const s = {
  wrap: { marginTop: 40 },
  heading: { fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 16 },
  form: { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 16, marginBottom: 20, display: 'flex', flexDirection: 'column', gap: 10 },
  stars: { display: 'flex', gap: 6, fontSize: 24 },
  star: { transition: 'color 0.1s' },
  textarea: { padding: '10px 12px', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 14, minHeight: 80, resize: 'vertical', outline: 'none' },
  submitBtn: { alignSelf: 'flex-end', padding: '8px 20px', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600 },
  list: { display: 'flex', flexDirection: 'column', gap: 12 },
  review: { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 14 },
  reviewHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: 6 },
  reviewer: { fontWeight: 600, fontSize: 13, color: 'var(--accent)' },
  stars2: { color: '#fbbf24', fontSize: 14 },
  comment: { color: 'var(--muted)', fontSize: 14, lineHeight: 1.5 },
};