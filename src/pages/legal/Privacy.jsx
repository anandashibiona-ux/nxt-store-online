import React, { useEffect } from 'react';
import styles from './Legal.module.css';

const Privacy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  // Function: Forces the browser window to scroll to the absolute top of the page whenever this component renders.

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Privacy Policy</h1>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>
          1. Commitment to Exclusivity & Privacy
        </h2>
        <p className={styles.text}>
          At NXT Boutique, we recognize that our clientele expects the highest
          standards of discretion. We are rigorously committed to safeguarding
          your personal information with the same precision applied to the
          horological masterpieces we curate. This policy details our protocols
          regarding data collection and client confidentiality.
        </p>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>2. Information Collection</h2>
        <p className={styles.text}>
          To provide bespoke services, private viewing arrangements, and
          seamless transactions, we collect necessary personal details including
          your name, encrypted communication coordinates, and secure shipping
          destinations. Financial transactions are processed via
          state-of-the-art encrypted gateways; NXT does not store your raw
          banking credentials.
        </p>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>3. Use of Personal Data</h2>
        <p className={styles.text}>
          Your data is utilized exclusively to elevate your NXT experience. This
          includes authenticating purchases, managing your personal horology
          portfolio, issuing digital invoices, and, with your explicit consent,
          providing discreet invitations to limited-edition releases.
        </p>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>
          4. Data Protection & Sovereignty
        </h2>
        <p className={styles.text}>
          We employ military-grade, industry-leading security architecture to
          prevent unauthorized access. We do not sell, lease, or distribute our
          private client manifest to third-party entities under any
          circumstances.
        </p>
      </div>
    </div>
  );
};

export default Privacy;