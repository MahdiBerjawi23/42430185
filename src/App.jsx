import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Shop from './pages/Shop';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
     
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Montserrat:wght@300;400;600&display=swap');
        
        body {
          margin: 0;
          padding: 0;
          font-family: 'Montserrat', sans-serif;
          background-color: #ffffff;
          color: #111111;
        }

        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 25px 8%;
          border-bottom: 1px solid #e5e5e5;
          background: #fff;
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .nav-logo {
          font-family: 'Playfair Display', serif;
          font-size: 26px;
          font-weight: 700;
          letter-spacing: 4px;
          text-decoration: none;
          color: #111111;
          text-transform: uppercase;
        }

        .nav-links {
          display: flex;
          gap: 35px;
        }

        .nav-links a {
          text-decoration: none;
          color: #111111;
          font-size: 13px;
          letter-spacing: 2px;
          text-transform: uppercase;
          transition: color 0.3s;
        }

        .nav-links a:hover {
          color: #666666;
        }

        .footer {
          text-align: center;
          padding: 40px 20px;
          border-top: 1px solid #e5e5e5;
          font-size: 12px;
          letter-spacing: 1px;
          color: #666666;
          background: #f9f9f9;
          margin-top: 40px;
        }

        @media (max-width: 768px) {
          .navbar {
            flex-direction: column;
            gap: 15px;
            padding: 20px;
          }
          .nav-links {
            gap: 20px;
          }
        }
      `}</style>

      <div className="app-container">
       
        <nav className="navbar">
          <Link to="/" className="nav-logo">Raffinée</Link>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </nav>

        <main className="content-window">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <footer className="footer">
          &copy; {new Date().getFullYear()} RAFFINÉE STUDIO. ALL RIGHTS RESERVED.
        </footer>
      </div>
    </BrowserRouter>
  );
}