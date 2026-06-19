import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './App.css';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = ['Start', 'Story', 'Rates', 'Benefits', 'FAQ'];

  return (
    <div className="app-container">
      <section className="hero-section">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_091828_e240eb17-6edc-4129-ad9d-98678e3fd238.mp4"
        />
        <div className="hero-overlay" />

        <div className="hero-content-wrapper">
          <nav className="navbar">
            <div className="navbar-container">
              <div className="navbar-brand">SkyElite</div>

              <ul className="navbar-menu navbar-menu-desktop">
                {navItems.map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="navbar-link">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>

              <button
                className="navbar-mobile-toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>

            {isMobileMenuOpen && (
              <div className="navbar-mobile-dropdown">
                <ul className="navbar-mobile-menu">
                  {navItems.map((item) => (
                    <li key={item}>
                      <a
                        href={`#${item.toLowerCase()}`}
                        className="navbar-link navbar-link-mobile"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </nav>

          <div className="hero-main-area">
            <div className="hero-content">
              <p className="hero-label">Private Jets</p>

              <h1 className="hero-heading">
                <span className="hero-heading-line hero-heading-line-light">Premium.</span>
                <span className="hero-heading-line hero-heading-line-dark">Accessible.</span>
              </h1>

              <p className="hero-subtitle">Your dedication deserves recognition.</p>

              <div className="hero-cta-group">
                <button className="btn btn-secondary">Discover</button>
                <button className="btn btn-primary">Book Now</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
