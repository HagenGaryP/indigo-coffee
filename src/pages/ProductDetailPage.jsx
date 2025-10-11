import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function ProductDetailPage() {
  const { slug } = useParams();

  const name = slug
    .split('-')
    .map(s => s.charAt(0).toUpperCase() + s.slice(1))
    .join(' ');

  return (
    <section className="section">
      <div className="page-container">
        <p><Link to="/products">Back to Products</Link></p>
        <h1>{name}</h1>
        <p className="muted">Details coming soon.</p>
      </div>
    </section>
  );
}
