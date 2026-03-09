import React from 'react';
import { motion } from 'framer-motion';

const CollectionCard = ({ title, category, image, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
        className="glass-card"
        style={{ overflow: 'hidden', cursor: 'pointer' }}
    >
        <div style={{ position: 'relative', height: '400px', overflow: 'hidden' }}>
            <img
                src={image}
                alt={title}
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                }}
                onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
            />
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                padding: '2rem',
                background: 'linear-gradient(to top, rgba(10, 10, 11, 0.9) 0%, transparent 100%)'
            }}>
                <p style={{ color: 'var(--accent)', fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                    {category}
                </p>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{title}</h3>
            </div>
        </div>
    </motion.div>
);

const Collections = ({ shirtImage, denimImage, heroImage }) => {
    const collections = [
        {
            title: "The Formal Edit",
            category: "Tuxedos & Suits",
            image: heroImage,
            delay: 0.1
        },
        {
            title: "Casual & Trend",
            category: "Printed & Check Shirts",
            image: shirtImage,
            delay: 0.2
        },
        {
            title: "Modern Essentials",
            category: "Denim & Bottom Wear",
            image: denimImage,
            delay: 0.3
        }
    ];

    return (
        <section id="collections" className="section-padding">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Curated <span className="accent-text">Collections</span></h2>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                        From high-stakes boardrooms to laid-back weekends, we have the perfect outfit for every occasion.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {collections.map((item, index) => (
                        <CollectionCard key={index} {...item} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Collections;
