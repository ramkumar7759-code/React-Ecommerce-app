import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

export default function Header() {
    const { getCartCount } = useContext(CartContext);
    const { user, logout, isAdmin } = useContext(AuthContext);

    return (
        <header>
            <h1>🛍️ RAM's Store</h1>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                <Link to="/cart">🛒 Cart</Link>
                <Link to="/offers">Offers</Link>
                <Link to="/contact">Contact</Link>
                {user ? (
                    <div style={{ display: 'flex', gap: '15px', alignItems: 'center', color: 'white' }}>
                        <span>👤 {user.name} {isAdmin() ? '(ADMIN)' : ''}</span>
                        <button
                            onClick={logout}
                            style={{
                                background: '#e74c3c',
                                padding: '8px 15px',
                                width: 'auto',
                                fontSize: '14px'
                            }}
                        >
                            Logout
                        </button>
                        {isAdmin() && <Link to="/admin-panel" style={{ color: '#ffc107', textDecoration: 'none' }}>Admin Panel</Link>}
                    </div>
                ) : (
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>👤 Login</Link>
                        <Link to="/admin-login" style={{ color: 'white', textDecoration: 'none' }}>🔐 Admin</Link>
                    </div>
                )}
            </nav>
        </header>
    );
}
