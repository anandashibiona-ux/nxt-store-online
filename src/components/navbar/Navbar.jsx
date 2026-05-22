import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, User, Watch } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { cart, favorites } = useShop();

  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY.current) {
        setIsVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  // Function: Tracks window scroll events. Hides the navbar if the user scrolls down past 80px, and makes it visible again as soon as they scroll up. This ensures the reading experience is clear but navigation is always accessible.

  const validCart = cart.filter((item) => item && item.ref);
  const cartCount = validCart.reduce(
    (acc, item) => acc + (item.quantity || 1),
    0
  );
  // Function: Calculates the total quantity of all items in the cart to dynamically update the red notification badge number on the shopping bag icon.

  return (
    <nav className={`${styles.nav} ${!isVisible ? styles.navHidden : ''}`}>
      <div className={styles.topRow}>
        <div className={styles.topLeft}>
          <a
            href="https://www.google.com/maps/place/NxtWave+Disruptive+Technologies+Private+Limited/@17.4207231,78.3296343,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcb9314ee3032c5:0x7e0a4c070327431b!8m2!3d17.4207231!4d78.3322092!16s%2Fg%2F11n7pz37ql?entry=ttu&g_ep=EgoyMDI2MDUxMS4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.navLinkSmall}
          >
            FIND A BOUTIQUE
          </a>
          {/* Redirect: External link opening in a new tab directing users to Google Maps */}
          <Link to="/contact" className={styles.navLinkSmall}>
            CONTACT US
          </Link>
          {/* Redirect: Internal link routing to the Contact page */}
        </div>

        <div className={styles.logo}>
          <Link to="/">
            <img
              src="https://i.postimg.cc/VrCNPy76/image.png"
              alt="NXT Boutique Logo"
              className={styles.customLogoImage}
            />
            {/* AESTHETIC MULTI-COLOR LOGO TEXT */}
            <span className={styles.logoText}>
              <span style={{ color: '#D4AF37' }}>N</span>
              <span style={{ color: '#FFFFFF' }}>X</span>
              <span style={{ color: '#D4AF37' }}>T</span>
            </span>
          </Link>
          {/* Redirect: Clicking the logo routes the user back to the root '/' Home page */}
        </div>

        <div className={styles.topRight}>
          <Link to="/cart" className={styles.iconLink}>
            <ShoppingBag size={18} />
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </Link>
          {/* Redirect: Routes to the Cart page */}
          <Link to="/profile" className={styles.iconLink}>
            <User size={18} />
          </Link>
          {/* Redirect: Routes to the Profile dashboard / Login portal */}
        </div>
      </div>

      <div className={styles.bottomRow}>
        <Link to="/brands" className={styles.navLink}>
          BRANDS
        </Link>
        {/* Redirect: Routes to the Partner Brands page */}
        <Link to="/collections" className={styles.navLink} title="Collection">
          <Watch size={20} strokeWidth={1.5} />
        </Link>
        {/* Redirect: Routes to the Classic Timepieces Collections page */}
        <Link to="/" className={styles.navLink}>
          WORLD OF NXT
        </Link>
        {/* Redirect: Routes back to the Home page */}
        <Link to="/smart-watches" className={styles.navLink}>
          SMART WATCHES
        </Link>
        {/* Redirect: Routes to the Smart Watches catalogue page */}
        <Link
          to="/favorites"
          className={`${styles.navLink} ${styles.favoriteLink}`}
        >
          <Heart
            size={14}
            className={favorites.length > 0 ? styles.heartActive : ''}
          />
          FAV {favorites.length > 0 && `(${favorites.length})`}
        </Link>
        {/* Redirect: Routes to the Favorites wishlist page */}
      </div>
    </nav>
  );
};

export default Navbar;