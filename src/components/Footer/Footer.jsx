import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <div className="footer">
      <h2 className="footer-logo">DeliCious</h2>
      <p className="footer-text">Delicious food made with love. Taste the best, live the best!</p>
      <hr />
      <div className="footer-bottom">
        <p>© 2025 FooDie. All Rights Reserved.</p>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
