import React from 'react';
import { ShoppingBag, Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="contact" style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--glass-border)', padding: '80px 0 40px' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '4rem', marginBottom: '60px' }}>
                    <div>
                        <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                            <ShoppingBag className="accent-text" size={28} />
                            <div>
                                <h1 style={{ fontSize: '1.4rem', lineHeight: '1', margin: 0 }}>DAY BY DAY</h1>
                                <p style={{ fontSize: '0.65rem', color: 'var(--accent)', letterSpacing: '0.1em', fontWeight: '600' }}>MEN'S WEAR</p>
                            </div>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                            Your destination for premium men's fashion in Tiruppur. Est. September 7, 2024.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <a href="#" className="btn-outline" style={{ padding: '0.5rem', borderRadius: '50%' }}><Instagram size={20} /></a>
                            <a href="#" className="btn-outline" style={{ padding: '0.5rem', borderRadius: '50%' }}><Facebook size={20} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>Quick Links</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <li><a href="#collections" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Collections</a></li>
                            <li><a href="#experience" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Store Experience</a></li>
                            <li><a href="#location" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Location</a></li>
                            <li><a href="tel:09342215498" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Contact Us</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>Contact Info</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                            <li style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                <MapPin size={20} className="accent-text" />
                                <a href="https://maps.app.goo.gl/vk1PvLvpJVq4rbFv5" target="_blank" rel="noopener noreferrer">
                                    <span>Pandian Nagar, PN Road, Chettipalayam,<br />Tiruppur, TN 641602</span>
                                </a>
                            </li>
                            <li style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                <Phone size={20} className="accent-text" />
                                <span>093422 15498</span>
                            </li>
                            <li style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                <Mail size={20} className="accent-text" />
                                <span>contact@daybydaymenswear.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div style={{
                    borderTop: '1px solid var(--glass-border)',
                    paddingTop: '30px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem'
                }}>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        © 2024 Day By Day Men's Wear. All rights reserved.
                    </p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Privacy Policy • Terms of Service
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
