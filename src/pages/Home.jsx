import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div style={{ paddingBottom: '60px' }}>
     
      <header style={{ 
        position: 'relative', 
        height: '70vh', 
        backgroundImage: 'url("https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop")', 
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.2)' }}></div>
        <div style={{ position: 'relative', textAlign: 'center', color: '#fff', padding: '0 20px' }}>
          <span style={{ letterSpacing: '4px', textTransform: 'uppercase', fontSize: '12px', display: 'block', marginBottom: '10px' }}>Collection 2026</span>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '50px', margin: '0 0 20px', fontWeight: '400' }}>Effortless Minimalism</h1>
          <Link to="/shop" style={{ display: 'inline-block', backgroundColor: '#fff', color: '#111', padding: '14px 35px', textDecoration: 'none', textTransform: 'uppercase', fontSize: '11px', letterSpacing: '2px', fontWeight: '600' }}>
            Shop Now
          </Link>
        </div>
      </header>

    
      <section style={{ padding: '80px 10%', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '32px', fontWeight: '400', marginBottom: '20px' }}>The Brand Ideal</h2>
        <p style={{ color: '#555', lineHeight: '1.8', fontSize: '15px' }}>
          Raffinée focuses on minimalist structures and clean tailored cuts. Crafted carefully by Mahdi Berjawi, each silhouette represents a premium, elegant option designed for modern daily styling profiles.
        </p>
      </section>
    </div>
  );
}