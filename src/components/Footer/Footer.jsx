/**
 * Footer Component
 */
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__left">
          <span className="footer__brand">TaskFlow</span>
          <span className="footer__sep">·</span>
          <span className="footer__copy">© {year} All rights reserved</span>
        </div>

        <div className="footer__right">
          <span className="footer__built">
            Built with
            <span className="footer__heart">♥</span>
            using MERN Stack
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
