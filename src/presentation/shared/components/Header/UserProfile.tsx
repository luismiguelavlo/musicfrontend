import React from 'react';
import styles from './Header.module.css';

export const UserProfile: React.FC = () => {
  return (
    <div className={styles.userProfile}>
      <a className={styles.premiumButton} href="#">
        Explore Premium
      </a>
      <div 
        className={styles.userAvatar}
        style={{
          backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCvG4pc_FHZkV75wotFOdBhug4Nc1ApyLMXyf8kFC_B4G8MFURAvHg54s4iW8aENS_7vOSgctSR8mxjfusmKdZFTqqq7eePIKhnYxj14kK5O8kUz3Arrjj5y1JjaSujTXT0HMynENhw_JCmbaZ5_jVmdvLpQ6UX5HhIAKmWgB5MFgd7rYqxKzjrFqtvUlJ5H2OMZDrzRcm6s5EDleZ02Kzj76IdYmtG2D4pkfUXagZtezWdfMGPVGAOfNOHRavi8YvENX4ZZqYZ4A")'
        }}
      />
    </div>
  );
};
