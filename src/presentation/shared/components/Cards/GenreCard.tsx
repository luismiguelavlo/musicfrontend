import React from 'react';
import styles from './Cards.module.css';

interface GenreCardProps {
  id: string;
  name: string;
  imageUrl: string;
  onClick?: () => void;
}

export const GenreCard: React.FC<GenreCardProps> = ({
  name,
  imageUrl,
  onClick
}) => {
  return (
    <div className={styles.genreCard} onClick={onClick}>
      <div 
        className={styles.genreImage}
        style={{ backgroundImage: `url("${imageUrl}")` }}
      />
      <p className={styles.genreName}>{name}</p>
    </div>
  );
};
