import React from 'react';

// CSS untuk footer bisa diletakkan di App.css atau inline seperti ini
const footerStyle = {
  backgroundColor: 'var(--footer-bg)',
  color: 'var(--footer-text)',
  padding: '2rem 1rem',
  marginTop: '4rem',
  textAlign: 'center',
  borderTop: '1px solid var(--border-color)',
};

const linkStyle = {
  color: 'var(--primary-color)',
  textDecoration: 'none',
  margin: '0 10px',
};

const Footer = () => {
  return (
    <footer style={footerStyle}>
      <p>© {new Date().getFullYear()} Student AI Notes. All Rights Reserved.</p>
      <p>Made with ❤️ for a productive study session.</p>
      <div>
        <a href="#about" style={linkStyle}>About</a>
        <a href="#privacy" style={linkStyle}>Privacy Policy</a>
        <a href="#contact" style={linkStyle}>Contact Us</a>
      </div>
    </footer>
  );
};

export default Footer;