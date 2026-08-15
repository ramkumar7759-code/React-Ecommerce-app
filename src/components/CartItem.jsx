import React from 'react';

export default function CartItem({ item, onRemove, onQuantityChange }) {
    const itemTotal = item.price * item.qty;

    return (
        <div className="cart-item">
            <div className="cart-item-info">
                <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>
                    {item.name}
                </div>
                <div style={{ color: '#666' }}>
                    ₹{item.price.toLocaleString('en-IN')} × {item.qty} = ₹{itemTotal.toLocaleString('en-IN')}
                </div>
            </div>
            <div className="cart-item-actions">
                <div className="quantity-control">
                    <button
                        onClick={() => onQuantityChange(item.id, item.qty - 1)}
                        style={{ padding: '5px 12px', width: 'auto' }}
                    >
                        −
                    </button>
                    <input
                        type="number"
                        value={item.qty}
                        onChange={(e) => onQuantityChange(item.id, parseInt(e.target.value) || 1)}
                        min="1"
                        max="10"
                    />
                    <button
                        onClick={() => onQuantityChange(item.id, item.qty + 1)}
                        style={{ padding: '5px 12px', width: 'auto' }}
                    >
                        +
                    </button>
                </div>
                <button
                    onClick={() => onRemove(item.id)}
                    style={{
                        background: '#ff6b6b',
                        padding: '8px 15px',
                        width: 'auto',
                        fontSize: '12px'
                    }}
                >
                    Remove
                </button>
            </div>
        </div>
    );
}
