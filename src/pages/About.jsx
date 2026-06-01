import React from 'react';


import img10 from '../assets/img10.jpeg'; 
import img11 from '../assets/img11.jpeg'; 
import img12 from '../assets/img12.jpeg'; 
import img13 from '../assets/img13.jpeg';

export default function About() {
  return (
    <div style={{ padding: '80px 8%', maxWidth: '1100px', margin: '0 auto', paddingBottom: '120px' }}>
    
      <header style={{ textAlign: 'center', marginBottom: '80px' }}>
        <span style={{ letterSpacing: '4px', textTransform: 'uppercase', fontSize: '11px', color: '#666', display: 'block', marginBottom: '10px' }}>Our Journey</span>
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '48px', fontWeight: '400', margin: 0 }}>The Story of Raffinée</h1>
      </header>

     
      <section style={{ display: 'flex', flexDirection: 'row', gap: '60px', alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: '80px' }}>
        
        
        <div style={{ flex: '1 1 550px', minWidth: '400px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
          <div style={{ height: '300px', overflow: 'hidden', backgroundColor: '#f5f5f5' }}>
            <img src={img10} alt="Raffinée inside wreckage" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ height: '300px', overflow: 'hidden', backgroundColor: '#f5f5f5' }}>
            <img src={img11} alt="Raffinée Nabatieh street destruction" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ height: '300px', overflow: 'hidden', backgroundColor: '#f5f5f5' }}>
            <img src={img12} alt="Newly rebuilt Raffinée entrance" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ height: '300px', overflow: 'hidden', backgroundColor: '#f5f5f5' }}>
            <img src={img13} alt="Stunning nighttime storefront facade" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>

        
        <div style={{ flex: '1 1 450px', minWidth: '300px' }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '28px', fontWeight: '400', marginBottom: '25px', letterSpacing: '1px' }}>Born in Nabatieh, Rebuilt with Pride</h2>
          
          <p style={{ color: '#555', lineHeight: '1.9', fontSize: '16px', marginBottom: '25px' }}>
            Established in 1999 in Nabatieh, Lebanon, Raffinée began as a vision dedicated to structural tailoring, quality textiles, and expressive design. Through decades of relentless hard work, dedication, and deep community roots, our workshop grew into a beloved destination for premium apparel.
          </p>
          
          <p style={{ color: '#555', lineHeight: '1.9', fontSize: '16px', marginBottom: '25px' }}>
            In 2025, our journey faced its greatest challenge when our physical store was tragically destroyed by an Israeli airstrike. It was a devastating loss, but the heart of Raffinée has always been bigger than stone and steel—it lives on in our passion and our community.
          </p>
          
          <p style={{ color: '#555', lineHeight: '1.9', fontSize: '16px', marginBottom: '25px' }}>
            Refusing to give up, we rose from the ashes. With unyielding determination, we picked up the pieces and rebuilt our workspace into an even more beautiful, vibrant studio. Today, each custom embroidery pattern and carefully crafted collection stands as a powerful symbol of our resilience, continuity, and renewed creativity.
          </p>
        </div>
      </section>

     
      <div style={{ 
        borderTop: '1px solid #eee', 
        paddingTop: '50px', 
        textAlign: 'center',
        marginTop: '20px'
      }}>
        <p style={{ 
          fontSize: '15px', 
          color: '#555', 
          marginBottom: '15px',
          fontStyle: 'italic'
        }}>
          If you need click the link to know more about us
        </p>
        <a 
          href="https://www.instagram.com/raffinee.2005?igsh=MWJzbndlczdmaGdsOQ==" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ 
            display: 'inline-block',
            backgroundColor: '#111', 
            color: '#fff', 
            textDecoration: 'none', 
            padding: '12px 35px',
            fontSize: '12px',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            fontWeight: '600',
            transition: 'background-color 0.2s ease'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#333'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#111'}
        >
          Follow Us On Instagram
        </a>
      </div>

    </div>
  );
}