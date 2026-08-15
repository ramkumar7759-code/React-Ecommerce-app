import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function Checkout() {
    const { cart, getCartTotal, clearCart } = useContext(CartContext);
    const navigate = useNavigate();
    const [selectedMethod, setSelectedMethod] = useState(null);
    const [message, setMessage] = useState({ text: '', type: '' });
    const [orderConfirmed, setOrderConfirmed] = useState(false);

    const [cardData, setCardData] = useState({
        cardName: '',
        cardNumber: '',
        cardExpiry: '',
        cardCvv: ''
    });

    const [upiData, setUpiData] = useState({ upiId: '' });
    const [bankData, setBankData] = useState({ bankSelect: '', netbankingUser: '' });

    if (cart.length === 0 && !orderConfirmed) {
        return (
            <div className="checkout-card" style={{ maxWidth: '600px', margin: '40px auto', textAlign: 'center' }}>
                <h2>Your cart is empty!</h2>
                <p>Add items before checking out.</p>
                <Link to="/products" style={{ textDecoration: 'none' }}>
                    <button style={{ marginTop: '15px' }}>Continue Shopping</button>
                </Link>
            </div>
        );
    }

    const handlePaymentMethodChange = (method) => {
        setSelectedMethod(method);
        setMessage({ text: '', type: '' });
    };

    const validateCard = () => {
        if (!cardData.cardName || !cardData.cardNumber || !cardData.cardExpiry || !cardData.cardCvv) {
            return "Please fill in all card details.";
        }
        const number = cardData.cardNumber.replace(/\s+/g, '');
        if (!/^\d{16}$/.test(number)) {
            return "Enter a valid 16-digit card number.";
        }
        if (!/^\d{2}\/\d{2}$/.test(cardData.cardExpiry)) {
            return "Expiry must be in MM/YY format.";
        }
        if (!/^\d{3}$/.test(cardData.cardCvv)) {
            return "Enter a valid 3-digit CVV.";
        }
        return null;
    };

    const validateUPI = () => {
        if (!upiData.upiId) {
            return "Please enter UPI ID.";
        }
        if (!/^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/.test(upiData.upiId)) {
            return "Enter a valid UPI ID.";
        }
        return null;
    };

    const validateNetBanking = () => {
        if (!bankData.bankSelect || !bankData.netbankingUser) {
            return "Please fill in all details.";
        }
        return null;
    };

    const handlePlaceOrder = () => {
        if (!selectedMethod) {
            setMessage({ text: "Please choose a payment method.", type: 'error' });
            return;
        }

        let error = null;

        if (selectedMethod === 'card') {
            error = validateCard();
        } else if (selectedMethod === 'upi') {
            error = validateUPI();
        } else if (selectedMethod === 'netbanking') {
            error = validateNetBanking();
        }

        if (error) {
            setMessage({ text: error, type: 'error' });
            return;
        }

        setMessage({ text: '✅ Payment successful! Order confirmed.', type: 'success' });
        setTimeout(() => {
            setOrderConfirmed(true);
            clearCart();
        }, 1500);
    };

    const total = getCartTotal();

    return (
        <>
            {!orderConfirmed ? (
                <div className="checkout-page">
                    <div className="checkout-card checkout-payment">
                        <h2>Secure Checkout</h2>
                        <p>Select your payment method and complete your order.</p>

                        <div className="payment-methods">
                            <label className="payment-option">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="card"
                                    checked={selectedMethod === 'card'}
                                    onChange={() => handlePaymentMethodChange('card')}
                                />
                                Credit / Debit Card
                            </label>
                            <label className="payment-option">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="upi"
                                    checked={selectedMethod === 'upi'}
                                    onChange={() => handlePaymentMethodChange('upi')}
                                />
                                UPI
                            </label>
                            <label className="payment-option">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="netbanking"
                                    checked={selectedMethod === 'netbanking'}
                                    onChange={() => handlePaymentMethodChange('netbanking')}
                                />
                                Net Banking
                            </label>
                            <label className="payment-option">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="cod"
                                    checked={selectedMethod === 'cod'}
                                    onChange={() => handlePaymentMethodChange('cod')}
                                />
                                Cash on Delivery
                            </label>
                        </div>

                        {selectedMethod === 'card' && (
                            <form className="payment-form">
                                <label htmlFor="cardName">Cardholder Name</label>
                                <input
                                    type="text"
                                    id="cardName"
                                    placeholder="John Doe"
                                    value={cardData.cardName}
                                    onChange={(e) => setCardData({ ...cardData, cardName: e.target.value })}
                                />
                                <label htmlFor="cardNumber">Card Number</label>
                                <input
                                    type="text"
                                    id="cardNumber"
                                    placeholder="1234 5678 9012 3456"
                                    maxLength="19"
                                    value={cardData.cardNumber}
                                    onChange={(e) => setCardData({ ...cardData, cardNumber: e.target.value })}
                                />
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <div style={{ flex: 1 }}>
                                        <label htmlFor="cardExpiry">Expiry</label>
                                        <input
                                            type="text"
                                            id="cardExpiry"
                                            placeholder="MM/YY"
                                            maxLength="5"
                                            value={cardData.cardExpiry}
                                            onChange={(e) => setCardData({ ...cardData, cardExpiry: e.target.value })}
                                        />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <label htmlFor="cardCvv">CVV</label>
                                        <input
                                            type="text"
                                            id="cardCvv"
                                            placeholder="123"
                                            maxLength="3"
                                            value={cardData.cardCvv}
                                            onChange={(e) => setCardData({ ...cardData, cardCvv: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </form>
                        )}

                        {selectedMethod === 'upi' && (
                            <form className="payment-form">
                                <label htmlFor="upiId">UPI ID</label>
                                <input
                                    type="text"
                                    id="upiId"
                                    placeholder="ram@bank"
                                    value={upiData.upiId}
                                    onChange={(e) => setUpiData({ ...upiData, upiId: e.target.value })}
                                />
                            </form>
                        )}

                        {selectedMethod === 'netbanking' && (
                            <form className="payment-form">
                                <label htmlFor="bankSelect">Choose Bank</label>
                                <select
                                    id="bankSelect"
                                    value={bankData.bankSelect}
                                    onChange={(e) => setBankData({ ...bankData, bankSelect: e.target.value })}
                                >
                                    <option value="">Select bank</option>
                                    <option value="SBI">SBI</option>
                                    <option value="HDFC">HDFC</option>
                                    <option value="ICICI">ICICI</option>
                                    <option value="Axis">Axis Bank</option>
                                    <option value="Kotak">Kotak Mahindra Bank</option>
                                </select>
                                <label htmlFor="netbankingUser">Customer Name</label>
                                <input
                                    type="text"
                                    id="netbankingUser"
                                    placeholder="Ramesh Kumar"
                                    value={bankData.netbankingUser}
                                    onChange={(e) => setBankData({ ...bankData, netbankingUser: e.target.value })}
                                />
                            </form>
                        )}

                        {selectedMethod === 'cod' && (
                            <div className="payment-form">
                                <p style={{ margin: '0 0 16px', color: '#444', lineHeight: '1.6' }}>
                                    Pay with cash when your order arrives. No card details required.
                                </p>
                            </div>
                        )}

                        {message.text && (
                            <div
                                className={`payment-message ${message.type}`}
                                style={{
                                    display: 'block',
                                    background: message.type === 'error' ? '#f8d7da' : '#d4edda',
                                    color: message.type === 'error' ? '#721c24' : '#155724',
                                    border: message.type === 'error' ? '1px solid #f5c6cb' : '1px solid #c3e6cb'
                                }}
                            >
                                {message.text}
                            </div>
                        )}

                        <button onClick={handlePlaceOrder} style={{ marginTop: '20px' }}>
                            Pay Now
                        </button>
                    </div>

                    <aside className="checkout-card checkout-summary">
                        <h3>Order Summary</h3>
                        <div>
                            {cart.map(item => (
                                <div key={item.id} className="summary-item">
                                    <span>{item.name} × {item.qty}</span>
                                    <strong>₹{(item.price * item.qty).toLocaleString('en-IN')}</strong>
                                </div>
                            ))}
                        </div>
                        <div className="summary-total">
                            <span>Total</span>
                            <span>₹{total.toLocaleString('en-IN')}</span>
                        </div>
                    </aside>
                </div>
            ) : (
                <div className="checkout-card" style={{ maxWidth: '700px', margin: '40px auto', textAlign: 'center' }}>
                    <div style={{ fontSize: '80px', marginBottom: '20px' }}>🎉</div>
                    <h2>Order Confirmed!</h2>
                    <p>Your payment was successful and your order is being processed.</p>
                    <div className="summary-total" style={{ marginTop: '20px' }}>
                        <span>Paid Amount</span>
                        <span>₹{total.toLocaleString('en-IN')}</span>
                    </div>
                    <Link to="/" style={{ textDecoration: 'none' }}>
                        <button style={{ marginTop: '20px' }}>Continue Shopping</button>
                    </Link>
                </div>
            )}
        </>
    );
}
