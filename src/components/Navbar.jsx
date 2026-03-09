import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Phone } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Collections', href: '#collections' },
    { name: 'Experience', href: '#experience' },
    { name: 'Location', href: '#location' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-bg-primary/80 backdrop-blur-lg border-b border-glass-border py-4' : 'bg-transparent py-6'
      }`}
      style={{
        backgroundColor: isScrolled ? 'rgba(10, 10, 11, 0.85)' : 'transparent',
        borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.08)' : 'none',
        backdropFilter: 'blur(12px)',
        padding: isScrolled ? '1rem 0' : '1.5rem 0'
      }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShoppingBag className="accent-text" size={28} />
          <div>
            <h1 style={{ fontSize: '1.4rem', lineHeight: '1', margin: 0 }}>DAY BY DAY</h1>
            <p style={{ fontSize: '0.65rem', color: 'var(--accent)', letterSpacing: '0.1em', fontWeight: '600' }}>MEN'S WEAR</p>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="desktop-links" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--text-secondary)' }}>
              {link.name}
            </a>
          ))}
          <a href="tel:09342215498" className="btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}>
            <Phone size={16} />
            Connect
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} style={{ display: 'none', color: '#ffffff' }}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @media (max-width: 768px) {
          .desktop-links { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}} />

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div style={{
          position: 'fixed',
          top: '0',
          left: '0',
          width: '100%',
          height: '100vh',
          backgroundColor: 'var(--bg-primary)',
          zIndex: '99',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '2rem'
        }}>
          <button onClick={() => setIsMobileMenuOpen(false)} style={{ position: 'absolute', top: '2rem', right: '2rem', color: '#ffffff' }}>
            <X size={32} />
          </button>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ fontSize: '1.5rem', fontWeight: '600' }}
            >
              {link.name}
            </a>
          ))}
          <a href="tel:09342215498" className="btn-primary" style={{ marginTop: '1rem' }}>
            <Phone size={20} />
            Call Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
