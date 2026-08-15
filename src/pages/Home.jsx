import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Home() {
    const featuredProducts = products.slice(0, 6);

    return (
        <>
            {/* Hero Banner */}
            <section className="hero">
                <div className="hero-text">
                    <h2>🔥 Big Sale is Live!</h2>
                    <p>Get up to 50% OFF on selected items</p>
                    <Link to="/products">
                        <button>🛍️ Shop Now</button>
                    </Link>
                </div>
            </section>

            {/* Offers Strip */}
            <section className="offers">
                <div className="offer-card">🎉 Buy 1 Get 1 Free</div>
                <div className="offer-card">💸 Flat ₹500 OFF</div>
                <div className="offer-card">🚚 Free Delivery</div>
            </section>

            {/* Featured Products */}
            <h2 className="section-title">⭐ Featured Products</h2>
            <div className="products">
                {featuredProducts.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                ))}
            </div>
        </>
    );
}
