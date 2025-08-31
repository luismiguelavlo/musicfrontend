import React from 'react';

import { HamburgerButton } from './HamburgerButton';
import styles from './Header.module.css';
import { UserProfile } from './UserProfile';

export const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <div className={styles.navControls}>
        <HamburgerButton />
      </div>
      <UserProfile />
    </header>
  );
};
