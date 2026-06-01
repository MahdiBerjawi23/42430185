import React from 'react';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully! Our client services team will reach out within 24 hours.");
  };

  return (
    <div style={{ padding: '80px 8%', maxWidth: '600px', margin: '0 auto', paddingBottom: '100px' }}>
      <header style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '40px', fontWeight: '400', margin: '0 0 10px' }}>Contact Services</h1>
        <p style={{ color: '#666', fontSize: '14px' }}>Inquiries regarding orders, appointments, or collections</p>
      </header>

     
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px', fontWeight: '600' }}>Full Name</label>
          <input type="text" required style={{ width: '100%', padding: '12px', border: '1px solid #ccc', boxSizing: 'border-box', fontSize: '14px', fontFamily: 'inherit' }} />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px', fontWeight: '600' }}>Email Address</label>
          <input type="email" required style={{ width: '100%', padding: '12px', border: '1px solid #ccc', boxSizing: 'border-box', fontSize: '14px', fontFamily: 'inherit' }} />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px', fontWeight: '600' }}>Message Details</label>
          <textarea required rows="5" style={{ width: '100%', padding: '12px', border: '1px solid #ccc', boxSizing: 'border-box', fontSize: '14px', fontFamily: 'inherit', resize: 'vertical' }}></textarea>
        </div>

        <button type="submit" style={{ backgroundColor: '#111', color: '#fff', border: 'none', padding: '15px 0', textTransform: 'uppercase', fontSize: '11px', letterSpacing: '2px', fontWeight: '600', cursor: 'pointer', marginTop: '10px' }}>
          Send Message
        </button>
      </form>
    </div>
  );
}