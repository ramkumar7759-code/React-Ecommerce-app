import React, { useState, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { products } from '../data/products';
import { CartContext } from '../context/CartContext';

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useContext(CartContext);
    const [quantity, setQuantity] = useState(1);
    const [addedMessage, setAddedMessage] = useState(false);

    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'white' }}>
                <h2>Product not found!</h2>
                <p style={{ marginBottom: '20px' }}>The product you're looking for doesn't exist.</p>
                <Link to="/products" style={{ textDecoration: 'none' }}>
                    <button>← Back to Products</button>
                </Link>
            </div>
        );
    }

    const handleIncreaseQty = () => {
        setQuantity(prev => (prev < 10 ? prev + 1 : prev));
    };

    const handleDecreaseQty = () => {
        setQuantity(prev => (prev > 1 ? prev - 1 : prev));
    };

    const handleAddToCart = () => {
        if (quantity < 1) {
            alert('Please enter valid quantity!');
            return;
        }
        addToCart(product, quantity);
        setAddedMessage(true);
        setTimeout(() => {
            setAddedMessage(false);
        }, 2000);
        setTimeout(() => {
            navigate('/cart');
        }, 1500);
    };

    return (
        <>
            {addedMessage && (
                <div style={{
                    position: 'fixed',
                    top: '100px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: '#4caf50',
                    color: 'white',
                    padding: '15px 30px',
                    borderRadius: '8px',
                    zIndex: 1000,
                    animation: 'fadeInUp 0.3s ease'
                }}>
                    ✅ Added to cart successfully!
                </div>
            )}

            <div className="details">
                <img src={product.img} alt={product.name} />
                <div>
                    <h2>{product.name}</h2>
                    <p>{product.desc}</p>
                    <h3>₹{product.price.toLocaleString('en-IN')}</h3>

                    {/* Quantity Selector Section */}
                    <div style={{
                        background: '#f9f9f9',
                        padding: '20px',
                        borderRadius: '12px',
                        margin: '25px 0',
                        border: '2px solid #ddd'
                    }}>
                        <label style={{
                            fontWeight: 'bold',
                            display: 'block',
                            marginBottom: '15px',
                            fontSize: '16px'
                        }}>
                            Select Quantity:
                        </label>

                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '15px',
                            background: 'white',
                            padding: '12px',
                            borderRadius: '10px',
                            border: '2px solid #ddd'
                        }}>
                            <button
                                type="button"
                                onClick={handleDecreaseQty}
                                style={{
                                    background: '#ff6b6b',
                                    padding: '8px 14px',
                                    borderRadius: '6px',
                                    color: 'white',
                                    fontSize: '18px',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontWeight: 'bold',
                                    width: '40px',
                                    height: '40px'
                                }}
                            >
                                −
                            </button>

                            <input
                                type="number"
                                value={quantity}
                                onChange={(e) => {
                                    const val = parseInt(e.target.value) || 1;
                                    setQuantity(val > 10 ? 10 : val < 1 ? 1 : val);
                                }}
                                min="1"
                                max="10"
                                style={{
                                    width: '60px',
                                    textAlign: 'center',
                                    border: 'none',
                                    fontSize: '18px',
                                    fontWeight: 'bold',
                                    padding: '8px',
                                    background: 'white',
                                    outline: 'none'
                                }}
                            />

                            <button
                                type="button"
                                onClick={handleIncreaseQty}
                                style={{
                                    background: '#11998e',
                                    padding: '8px 14px',
                                    borderRadius: '6px',
                                    color: 'white',
                                    fontSize: '18px',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontWeight: 'bold',
                                    width: '40px',
                                    height: '40px'
                                }}
                            >
                                +
                            </button>

                            <span style={{
                                marginLeft: 'auto',
                                color: '#666',
                                fontSize: '14px'
                            }}>
                                Max: 10 items
                            </span>
                        </div>
                    </div>

                    <button onClick={handleAddToCart} style={{ marginTop: '15px' }}>
                        ✨ Add to Cart
                    </button>
                    <Link to="/products" style={{
                        display: 'block',
                        textAlign: 'center',
                        marginTop: '15px',
                        color: '#667eea',
                        textDecoration: 'none',
                        fontWeight: 'bold'
                    }}>
                        ← Back to Products
                    </Link>
                </div>
            </div>
        </>
    );
}
