import React, { useState, useMemo } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Products() {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProducts = useMemo(() => {
        if (!searchQuery) {
            return products;
        }

        return products.filter(p =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.desc.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    return (
        <>
            <h2 className="section-title">📦 All Products</h2>

            <div style={{
                background: 'white',
                padding: '20px 40px',
                maxWidth: '1400px',
                margin: '0 auto 30px',
                borderRadius: '15px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
            }}>
                <input
                    type="text"
                    placeholder="🔍 Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '15px',
                        border: '2px solid #ddd',
                        borderRadius: '8px',
                        fontSize: '16px',
                        transition: '0.3s'
                    }}
                />
            </div>

            {filteredProducts.length === 0 ? (
                <div style={{
                    gridColumn: '1/-1',
                    textAlign: 'center',
                    padding: '40px',
                    color: 'white',
                    fontSize: '18px'
                }}>
                    <h3>No products found for "{searchQuery}"</h3>
                </div>
            ) : (
                <div className="products">
                    {filteredProducts.map((product, index) => (
                        <ProductCard key={product.id} product={product} index={index} />
                    ))}
                </div>
            )}
        </>
    );
}
