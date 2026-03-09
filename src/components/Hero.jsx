import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, MapPin } from 'lucide-react';

const Hero = ({ heroImage }) => {
    return (
        <section style={{
            position: 'relative',
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            overflow: 'hidden'
        }}>
            {/* Background Image */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: -1
            }}>
                <img
                    src={heroImage}
                    alt="Premium Men's Fashion"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: '0.6' }}
                />
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(to right, var(--bg-primary) 0%, rgba(10, 10, 11, 0.4) 50%, transparent 100%), linear-gradient(to top, var(--bg-primary) 0%, transparent 40%)'
                }} />
            </div>

            <div className="container">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ maxWidth: '650px' }}
                >
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.5rem 1rem',
                        background: 'var(--glass-bg)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: '100px',
                        marginBottom: '1.5rem',
                        fontSize: '0.85rem'
                    }}>
                        <span className="accent-text" style={{ display: 'flex', gap: '2px' }}>
                            <Star size={12} fill="currentColor" />
                            <Star size={12} fill="currentColor" />
                            <Star size={12} fill="currentColor" />
                            <Star size={12} fill="currentColor" />
                            <Star size={12} fill="currentColor" />
                        </span>
                        <span>Tiruppur's Top Rated Boutique</span>
                    </div>

                    <h1 style={{ fontSize: 'clamp(3rem, 8vw, 4.5rem)', lineHeight: '1.1', marginBottom: '1.5rem' }}>
                        Modern Elegance <br />
                        <span className="accent-text">Redefined.</span>
                    </h1>

                    <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '500px' }}>
                        Curated collections of premium tuxedos, formal wear, and trending casuals for the modern man. Experience style that fits your lifestyle.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <a href="#collections" className="btn-primary">
                            Explore Collections <ArrowRight size={18} />
                        </a>
                        <a href="#location" className="btn-outline">
                            <MapPin size={18} /> Visit Store
                        </a>
                    </div>

                    <div style={{ marginTop: '3rem', display: 'flex', gap: '3rem' }}>
                        <div>
                            <h3 style={{ fontSize: '1.5rem', color: 'var(--accent)' }}>5.0</h3>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Google Rating</p>
                        </div>
                        <div style={{ width: '1px', background: 'var(--glass-border)' }} />
                        <div>
                            <h3 style={{ fontSize: '1.5rem', color: 'var(--accent)' }}>4.7</h3>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Justdial Rating</p>
                        </div>
                        <div style={{ width: '1px', background: 'var(--glass-border)' }} />
                        <div>
                            <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>100+</h3>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Curated Styles</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
