import React from 'react';

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-info">
          <p className="footer-name">Shagun Raghav</p>
          <p className="footer-email">[shagunraghav753@gmail.com]</p>
        </div>
        <div className="footer-cta">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-btn"
            id="footer-digital-heroes-btn"
          >
            Built for Digital Heroes
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Resume Builder. All rights reserved.</p>
      </div>
    </footer>
  );
}
