import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Contact from './pages/Contact';
import Offers from './pages/Offers';

import './index.css';

function App() {
    return (
        <Router>
            <AuthProvider>
                <CartProvider>
                    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
                        <Header />
                        <main style={{ flex: 1 }}>
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/products" element={<Products />} />
                                <Route path="/product/:id" element={<ProductDetail />} />
                                <Route path="/cart" element={<Cart />} />
                                <Route path="/checkout" element={<Checkout />} />
                                <Route path="/contact" element={<Contact />} />
                                <Route path="/offers" element={<Offers />} />
                                <Route path="*" element={
                                    <div style={{
                                        textAlign: 'center',
                                        padding: '60px 20px',
                                        color: 'white'
                                    }}>
                                        <h2>404 - Page Not Found</h2>
                                        <p style={{ marginBottom: '20px' }}>The page you're looking for doesn't exist.</p>
                                    </div>
                                } />
                            </Routes>
                        </main>
                        <Footer />
                    </div>
                </CartProvider>
            </AuthProvider>
        </Router>
    );
}

export default App;
