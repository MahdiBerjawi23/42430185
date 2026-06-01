import React, { useState } from 'react';


import img1 from '../assets/img1.jpeg';
import img2 from '../assets/img2.jpeg';
import img3 from '../assets/img3.jpeg';
import img4 from '../assets/img4.jpeg';
import img5 from '../assets/img5.jpeg';
import img6 from '../assets/img6.jpeg';
import img7 from '../assets/img7.jpeg';
import img8 from '../assets/img8.jpeg';
import img9 from '../assets/img9.jpeg';

export default function Shop() {
  const [cartCount, setCartCount] = useState(0);

 
  const products = [
    { id: 1, name: "Multi-Stripe Detached Ring Jacket", price: "$48.00", img: img1 },
    { id: 2, name: "Embellished Oversized Denim Shirt", price: "$52.00", img: img2 },
    { id: 3, name: "Embroidered Cuff Mandarin Blouse", price: "$38.00", img: img3 },
    { id: 4, name: "Geometric Tribal Pattern Denim", price: "$55.00", img: img4 },
    { id: 5, name: "Medallion Band Accent Overshirt", price: "$42.00", img: img5 },
    { id: 6, name: "Tassel Fringe Emerald Jacket", price: "$49.00", img: img6 },
    { id: 7, name: "Orange Relax Graphic Panel Jacket", price: "$45.00", img: img7 },
    { id: 8, name: "Beautiful Day Graphic Sand Shacket", price: "$45.00", img: img8 },
    { id: 9, name: "Distressed Colorway Patch Shirts", price: "$35.00", img: img9 }
  ];

  return (
    <div style={{ paddingBottom: '80px' }}>
     
      <div style={{ backgroundColor: '#111', color: '#fff', textAlign: 'center', padding: '12px 0', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase' }}>
        Shopping Bag Counter: <strong>[{cartCount} Items Selected]</strong>
      </div>

      <header style={{ padding: '60px 20px', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '40px', fontWeight: '400', margin: '0 0 10px' }}>The Catalogue</h1>
        <p style={{ color: '#666', fontStyle: 'italic', fontSize: '14px' }}>Free express global shipping included on all seasonal selections</p>
      </header>

      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '40px',
        padding: '0 8%'
      }}>
        {products.map((product) => (
          <div key={product.id} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column' }}>
            <div style={{ overflow: 'hidden', height: '380px', backgroundColor: '#f5f5f5', marginBottom: '15px' }}>
              <img src={product.img} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <h3 style={{ fontSize: '14px', fontWeight: '600', margin: '0 0 8px', letterSpacing: '1px' }}>{product.name}</h3>
            <p style={{ color: '#555', fontSize: '14px', margin: '0 0 15px' }}>{product.price}</p>
            <button 
              onClick={() => { setCartCount(cartCount + 1); alert(`${product.name} added to shopping bag.`); }}
              style={{
                backgroundColor: '#111', color: '#fff', border: 'none', padding: '12px 0',
                textTransform: 'uppercase', fontSize: '11px', letterSpacing: '2px', cursor: 'pointer', marginTop: 'auto'
              }}
            >
              Add To Bag
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}