import React, { useEffect } from 'react';
import styles from './Legal.module.css';

const LegalNotice = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  // Function: Forces the browser window to scroll to the absolute top of the page whenever this component renders, ensuring the user doesn't start halfway down the page if they clicked the link from the footer.

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Legal Notice</h1>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Corporate Headquarters</h2>
        <p className={styles.text}>
          <strong>NXT Horology Maison</strong>
          <br />
          NXT Institute of Advanced Technologies
          <br />
          Warangal, Telangana 506001
          <br />
          India
        </p>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Intellectual Property</h2>
        <p className={styles.text}>
          All content manifested on this digital platform—including but not
          limited to high-fidelity imagery, logos, typographic treatments, video
          assets, and architectural layouts—is the exclusive intellectual
          property of NXT and its respective partner brands. Reproduction,
          duplication, or digital scraping of this material without express
          written consent is strictly prohibited.
        </p>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Authenticity Guarantee</h2>
        <p className={styles.text}>
          NXT is a fully authorized and certified purveyor of all featured
          luxury brands. We unconditionally guarantee the authenticity of every
          timepiece, accompanied by official manufacturer warranties and NXT
          certificates of origin.
        </p>
      </div>
    </div>
  );
};

export default LegalNotice;