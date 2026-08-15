import React from 'react';
import { Link } from 'react-router-dom';

export default function Offers() {
    const offersData = [
        {
            id: 1,
            icon: '🔥',
            title: '50% OFF',
            description: 'Get flat 50% discount on selected electronics and gadgets.',
            validTill: '31st May 2026'
        },
        {
            id: 2,
            icon: '🎁',
            title: 'Buy 1 Get 1 Free',
            description: 'On selected fashion and accessories items. Limited quantity available!',
            validTill: '30th May 2026'
        },
        {
            id: 3,
            icon: '💸',
            title: 'Flat ₹500 OFF',
            description: 'On every purchase above ₹2000. Use code: SAVE500',
            validTill: '15th June 2026'
        },
        {
            id: 4,
            icon: '🚚',
            title: 'Free Delivery',
            description: 'Free shipping on all orders above ₹500. No hidden charges!',
            validTill: 'Always Available'
        },
        {
            id: 5,
            icon: '💳',
            title: 'Cashback',
            description: 'Get 10% cashback on credit/debit card payments. Instant refund!',
            validTill: '31st May 2026'
        },
        {
            id: 6,
            icon: '🌟',
            title: 'Loyalty Rewards',
            description: 'Earn points on every purchase and redeem them for discounts!',
            validTill: 'Always Available'
        }
    ];

    return (
        <>
            <h2 className="section-title">🎁 Special Offers & Deals</h2>

            <div className="products">
                {offersData.map((offer, index) => (
                    <div
                        key={offer.id}
                        className="card"
                        style={{ animation: `fadeInUp 0.6s ease ${index * 0.1}s backwards` }}
                    >
                        <h3 style={{ fontSize: '24px', color: '#667eea' }}>
                            {offer.icon} {offer.title}
                        </h3>
                        <p>{offer.description}</p>
                        <p style={{ fontWeight: 'bold', color: '#666' }}>
                            Valid Till: {offer.validTill}
                        </p>
                        <Link to="/products" style={{ textDecoration: 'none' }}>
                            <button>Shop Now</button>
                        </Link>
                    </div>
                ))}
            </div>
        </>
    );
}
