import React from 'react';
import { GoodEveningSection } from '../components/GoodEveningSection';
import { JumpBackInSection } from '../components/JumpBackInSection';
import { BrowseAllSection } from '../components/BrowseAllSection';
import styles from '../components/HomeSections.module.css';

export const HomePage: React.FC = () => {
  return (
    <div className={styles.container}>
      <GoodEveningSection />
      <JumpBackInSection />
      <BrowseAllSection />
    </div>
  );
};
