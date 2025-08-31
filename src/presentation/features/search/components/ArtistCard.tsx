import React from 'react';
import styles from './ArtistCard.module.css';

interface ArtistCardProps {
  id: string;
  name: string;
  type: string;
  imageUrl: string;
}

export const ArtistCard: React.FC<ArtistCardProps> = ({
  id,
  name,
  type,
  imageUrl
}) => {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <div 
          className={styles.image}
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
      </div>
      <div className={styles.info}>
        <p className={styles.name}>{name}</p>
        <p className={styles.type}>{type}</p>
      </div>
    </div>
  );
};
