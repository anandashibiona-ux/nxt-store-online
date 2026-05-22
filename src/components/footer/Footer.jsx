import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.column}>
          <Link
            to="/"
            className={styles.logo}
            style={{ textDecoration: 'none' }}
          >
            {/* Redirect: Sends user to the homepage */}
            <img
              src="https://i.postimg.cc/VrCNPy76/image.png"
              alt="NXT Logo"
              className={styles.customLogoImage}
            />
            <span
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.2rem',
                letterSpacing: '4px',
                fontWeight: 'bold',
              }}
            >
              <span
                style={{
                  color: 'var(--accent-gold)',
                  transition: 'color 0.5s ease',
                }}
              >
                N
              </span>
              <span
                style={{
                  color: 'var(--text-primary)',
                  transition: 'color 0.5s ease',
                }}
              >
                X
              </span>
              <span
                style={{
                  color: 'var(--accent-gold)',
                  transition: 'color 0.5s ease',
                }}
              >
                T
              </span>
            </span>
          </Link>
          <p className={styles.description}>
            Elevating the standard of luxury timepieces. Experience precision,
            heritage, and unparalleled craftsmanship.
          </p>
          <div className={styles.socials}>
            <a
              href="https://www.instagram.com/niat_india?igsh=b3I0bnk5aGZlbXln"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
            >
              {/* Redirect: Opens Instagram in a new tab */}
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://youtube.com/@niatindia.?si=mEGL1h1SEz5Km2_J"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
            >
              {/* Redirect: Opens YouTube in a new tab */}
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.5 7.1c0 0-.2-1.7.6-2.5C4 3.6 5.1 3.6 5.6 3.6 9.5 3.3 12 3.3 12 3.3s2.5 0 6.4.3c.5 0 1.6 0 2.5 1 .8.8.6 2.5.6 2.5s.3 1.8.3 3.6v2.6c0 1.8-.3 3.6-.3 3.6s.2 1.7-.6 2.5c-.9 1-2 1-2.5 1-3.9.3-6.4.3-6.4.3s-2.5 0-6.4-.3c-.5 0-1.6 0-2.5-1-.8-.8-.6-2.5-.6-2.5S2.2 15.1 2.2 13.3v-2.6c0-1.8.3-3.6.3-3.6z" />
                <path d="M9.8 14.8l5.5-2.8-5.5-2.8v5.6z" />
              </svg>
            </a>
          </div>
        </div>

        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Collections</h3>
          <Link to="/smart-watches" className={styles.link}>
            {/* Redirect: Internal link to Smart Watches page */}
            Smart Watches
          </Link>
          <Link to="/collections" className={styles.link}>
            {/* Redirect: Internal link to Collections page */}
            Classic Timepieces
          </Link>
          <Link to="/brands" className={styles.link}>
            {/* Redirect: Internal link to Brands page */}
            Partner Brands
          </Link>
          <Link to="/favorites" className={styles.link}>
            {/* Redirect: Internal link to Favorites page */}
            Your Favorites
          </Link>
        </div>

        <div className={styles.column}>
          <h3 className={styles.columnTitle}>Client Services</h3>
          <Link to="/profile" className={styles.link}>
            {/* Redirect: Internal link to Profile/Account page */}
            My Account
          </Link>
          <Link to="/cart" className={styles.link}>
            {/* Redirect: Internal link to Cart/Checkout page */}
            Checkout
          </Link>
          <Link to="/contact" className={styles.link}>
            {/* Redirect: Internal link to Contact/Support page */}
            FAQ & Support
          </Link>
          <Link to="/contact" className={styles.link}>
            {/* Redirect: Internal link to Contact page */}
            Private Viewing
          </Link>
        </div>

        <div className={`${styles.column} ${styles.newsletter}`}>
          <h3 className={styles.columnTitle}>Newsletter</h3>
          <p>
            Subscribe for exclusive updates and early access to new collections.
          </p>
          <div className={styles.inputGroup}>
            <input
              type="email"
              placeholder="Email Address"
              className={styles.input}
            />
            <button className={styles.submitBtn}>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>© {new Date().getFullYear()} NXT. All rights reserved.</p>
        <div className={styles.bottomLinks}>
          <Link to="/privacy">Privacy Policy</Link>
          {/* Redirect: Internal link to Privacy Policy page */}
          <Link to="/terms">Terms of Service</Link>
          {/* Redirect: Internal link to Terms of Service page */}
          <Link to="/legal">Legal Notice</Link>
          {/* Redirect: Internal link to Legal Notice page */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;