import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import CartItem from '../components/CartItem';

export default function Cart() {
    const { cart, removeFromCart, updateQuantity, getCartTotal } = useContext(CartContext);

    if (cart.length === 0) {
        return (
            <div className="empty-cart">
                <h2>Your cart is empty!</h2>
                <p>Start shopping now</p>
                <Link to="/products" style={{ textDecoration: 'none' }}>
                    <button style={{ marginTop: '15px' }}>Continue Shopping</button>
                </Link>
            </div>
        );
    }

    return (
        <>
            <h2 className="section-title">🛒 Your Shopping Cart</h2>

            <div className="cart-items">
                {cart.map(item => (
                    <CartItem
                        key={item.id}
                        item={item}
                        onRemove={removeFromCart}
                        onQuantityChange={updateQuantity}
                    />
                ))}
            </div>

            <div className="total-section">
                💳 Grand Total: ₹{getCartTotal().toLocaleString('en-IN')}
            </div>

            <div style={{
                textAlign: 'center',
                maxWidth: '1400px',
                margin: '20px auto',
                padding: '20px'
            }}>
                <Link to="/checkout" style={{ textDecoration: 'none' }}>
                    <button className="checkout-btn">✅ Proceed to Checkout</button>
                </Link>
            </div>
        </>
    );
}
