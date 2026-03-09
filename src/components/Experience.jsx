import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, ShieldCheck, Tag, Clock } from 'lucide-react';

const Feature = ({ icon: Icon, title, desc }) => (
    <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div style={{
            flexShrink: 0,
            width: '50px',
            height: '50px',
            borderRadius: '12px',
            background: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent)'
        }}>
            <Icon size={24} />
        </div>
        <div>
            <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{title}</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{desc}</p>
        </div>
    </div>
);

const Experience = () => {
    return (
        <section id="experience" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>
                            A Boutique <br /> <span className="accent-text">Service Experience</span>
                        </h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>
                            At Day By Day, we don't just sell clothes; we help you find your signature look. Our dedicated staff provides personalized assistance for every customer.
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                            <Feature
                                icon={UserCheck}
                                title="Personalized Styling"
                                desc="Expert staff assistance to help you select the perfect outfit for any occasion."
                            />
                            <Feature
                                icon={ShieldCheck}
                                title="Quality Assurance"
                                desc="Every piece in our collection is handpicked for fabric quality and craftsmanship."
                            />
                            <Feature
                                icon={Tag}
                                title="Practical Pricing"
                                desc="High-end fashion aesthetics without the high-end boutique price tag."
                            />
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="glass-card"
                        style={{ padding: '3rem', position: 'relative', overflow: 'hidden' }}
                    >
                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>Visit Our Store</h3>
                            <div style={{ marginBottom: '2rem' }}>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>Hours</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Clock size={18} className="accent-text" />
                                    <p>Open Daily • 10:00 AM – 10:00 PM</p>
                                </div>
                            </div>

                            <div style={{ marginBottom: '2rem' }}>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>Location</p>
                                <p>Pandian Nagar, PN Road, Chettipalayam,<br />Tiruppur, Tamil Nadu – 641602</p>
                            </div>

                            <a
                                href="https://maps.app.goo.gl/vk1PvLvpJVq4rbFv5"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary"
                                style={{ width: '100%', justifyContent: 'center' }}
                            >
                                Get Directions
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
