import React, { useState } from 'react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.name && formData.email && formData.message) {
            setSubmitted(true);
            setTimeout(() => {
                setFormData({ name: '', email: '', message: '' });
                setSubmitted(false);
            }, 3000);
        }
    };

    return (
        <>
            <h2 className="section-title">📞 Contact Us</h2>

            <div className="contact-container">
                <div className="contact-grid">
                    <div className="contact-card">
                        <div className="contact-card-icon">📍</div>
                        <h3>Address</h3>
                        <p>Meenakshi Amman Temple Road<br />Madurai, Tamil Nadu<br />India - 625001</p>
                    </div>

                    <div className="contact-card">
                        <div className="contact-card-icon">📱</div>
                        <h3>Phone</h3>
                        <p><strong>+91 98765 43210</strong><br /><strong>+91 98765 43211</strong><br />Mon-Fri: 10 AM - 6 PM</p>
                    </div>

                    <div className="contact-card">
                        <div className="contact-card-icon">✉️</div>
                        <h3>Email</h3>
                        <p><strong>support@ramsstore.com</strong><br /><strong>info@ramsstore.com</strong><br />Response within 24 hours</p>
                    </div>
                </div>

                <div className="contact-form-section">
                    <h3 style={{ marginBottom: '25px', fontSize: '24px' }}>Send us a Message</h3>

                    {submitted && (
                        <div style={{
                            background: '#d4edda',
                            color: '#155724',
                            padding: '15px',
                            borderRadius: '8px',
                            marginBottom: '20px',
                            border: '1px solid #c3e6cb'
                        }}>
                            ✅ Message sent successfully! We'll get back to you soon.
                        </div>
                    )}

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        <textarea
                            name="message"
                            placeholder="Your Message"
                            rows="5"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        />
                        <button type="submit">📤 Send Message</button>
                    </form>
                </div>

                <div style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    padding: '30px',
                    borderRadius: '15px',
                    marginTop: '30px',
                    textAlign: 'center'
                }}>
                    <h3 style={{ marginBottom: '15px' }}>Customer Support Available</h3>
                    <p>📞 Call us for instant support | 💬 Live chat available on website | 📧 Email us anytime</p>
                    <p style={{ marginTop: '15px', fontSize: '14px' }}>We're here to help you with any questions or concerns!</p>
                </div>
            </div>
        </>
    );
}
