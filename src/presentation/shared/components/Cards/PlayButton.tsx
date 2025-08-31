import React from 'react';
import styles from './Cards.module.css';

interface PlayButtonProps {
  className?: string;
  onClick?: () => void;
}

export const PlayButton: React.FC<PlayButtonProps> = ({ className = '', onClick }) => {
  const buttonClassName = className 
    ? `${styles.playButton} ${className}` 
    : styles.playButton;

  return (
    <button className={buttonClassName} onClick={onClick}>
      <svg className={styles.playButtonIcon} fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM8 13.5V6.5l5 3.5-5 3.5z"></path>
      </svg>
    </button>
  );
};
