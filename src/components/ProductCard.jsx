import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product, index }) {
    return (
        <div className="card" style={{ animation: `fadeInUp 0.6s ease ${index * 0.1}s backwards` }}>
            <img src={product.img} alt={product.name} loading="lazy" />
            <h3>{product.name}</h3>
            <p>{product.desc.substring(0, 50)}...</p>
            <div className="price">₹{product.price.toLocaleString('en-IN')}</div>
            <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
                <button style={{ width: '100%' }}>View Details</button>
            </Link>
        </div>
    );
}
