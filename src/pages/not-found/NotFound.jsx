import React from 'react';
import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

const NotFound = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.errorCode}>404</h1>
      <h2 className={styles.title}>Salon Not Found</h2>
      <p className={styles.description}>
        The exclusive collection or boutique salon you are looking for does not exist, or has been moved to our private archives.
      </p>
      
      <Link to="*" className={styles.homeBtn}>
        RETURN TO HOME 
      </Link>
      {/* Redirect: Uses the Link component from react-router-dom to safely route the lost user back to the root '/'
      // Home page without a full browser reload. */}
      
    </div>
  );
};

export default NotFound;