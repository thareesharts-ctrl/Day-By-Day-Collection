import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collections from './components/Collections';
import Experience from './components/Experience';
import Footer from './components/Footer';

// Assets
import heroImg from './assets/Hero.webp';
import shirtsImg from './assets/2025-04-30.webp';
import denimImg from './assets/2025-02-17.webp';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero heroImage={heroImg} />

      <main>
        {/* Trust Bar / Social Proof */}
        <section style={{
          background: 'var(--bg-tertiary)',
          padding: '2.5rem 0',
          borderBottom: '1px solid var(--glass-border)',
          borderTop: '1px solid var(--glass-border)'
        }}>
          <div className="container" style={{
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '2rem'
          }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>Google Reviews</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: '700' }}>5.0 Rating</span>
                <span className="accent-text" style={{ fontSize: '1rem' }}>★★★★★</span>
              </div>
            </div>

            <div style={{ width: '1px', height: '40px', background: 'var(--glass-border)', display: 'none' }} className="divider" />

            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>Justdial Rated</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: '700' }}>4.7 Rating</span>
                <span className="accent-text" style={{ fontSize: '1rem' }}>★★★★★</span>
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>Established</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: '700' }}>Sept 2024</span>
              </div>
            </div>
          </div>
        </section>

        <Collections heroImage={heroImg} shirtImage={shirtsImg} denimImage={denimImg} />

        <Experience />

        {/* Location Section */}
        <section id="location" className="section-padding">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Find Our <span className="accent-text">Boutique</span></h2>
              <p style={{ color: 'var(--text-secondary)' }}>Located in the heart of Tiruppur's commercial district.</p>
            </div>

            <div className="glass-card" style={{ height: '450px', width: '100%', overflow: 'hidden' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d31314.322605064077!2d77.3272017!3d11.1661265!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba905006863f93b%3A0xb0819191dc66a95a!2sDAY%20BY%20DAY%20MEN&#39;S%20WEAR!5e0!3m2!1sen!2sin!4v1773052347659!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style dangerouslySetInnerHTML={{
        __html: `
        @media (min-width: 768px) {
          .divider { display: block !important; }
        }
      `}} />
    </div>
  );
}

export default App;
