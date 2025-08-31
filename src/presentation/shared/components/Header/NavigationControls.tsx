import React from 'react';
import styles from './Header.module.css';

export const NavigationControls: React.FC = () => {
  return (
    <div className={styles.navControls}>
      <button className={styles.navButton}>
        <svg className={styles.navIcon} fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
          <path d="m15 18-6-6 6-6"></path>
        </svg>
      </button>
      <button className={styles.navButton}>
        <svg className={styles.navIcon} fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
          <path d="m9 18 6-6-6-6"></path>
        </svg>
      </button>
    </div>
  );
};
