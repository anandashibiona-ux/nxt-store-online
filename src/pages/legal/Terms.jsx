import React, { useEffect } from 'react';
import styles from './Legal.module.css';

const Terms = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  // Function: Forces the browser window to scroll to the absolute top of the page whenever this component renders.

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Terms of Service</h1>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>1. Acceptance of Terms</h2>
        <p className={styles.text}>
          By accessing the digital salons of NXT Boutique, you agree to be bound
          by these Terms of Service. These conditions ensure the integrity of
          our platform and the authenticity of the transactions conducted
          within.
        </p>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>
          2. Artisanal Integrity & Availability
        </h2>
        <p className={styles.text}>
          All timepieces presented are subject to strict availability. Due to
          the limited production runs and artisanal nature of our premium
          collections, NXT reserves the right to limit the quantity of items
          purchased per client and to refuse service or cancel orders at our
          sole discretion.
        </p>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>3. Valuation and Transactions</h2>
        <p className={styles.text}>
          All valuations are subject to change without prior notice. Upon
          initiation of checkout, your digital invoice acts as a binding
          agreement. Title and risk of loss transfer to the client upon our
          delivery of the timepiece to the secure courier.
        </p>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>4. Return & Concierge Policies</h2>
        <p className={styles.text}>
          NXT maintains a rigorous quality assurance protocol. Returns are
          strictly governed by our bespoke return policy and must be initiated
          within the mandated grace period, provided the timepiece remains in
          unworn, pristine condition with all original seals intact.
        </p>
      </div>
    </div>
  );
};

export default Terms;