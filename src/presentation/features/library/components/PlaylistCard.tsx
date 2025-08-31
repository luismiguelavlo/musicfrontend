import React from 'react';
import styles from './PlaylistCard.module.css';

interface PlaylistCardProps {
  id: string;
  name: string;
  author: string;
  imageUrl: string;
  onPlay?: () => void;
  onClick?: () => void;
}

export const PlaylistCard: React.FC<PlaylistCardProps> = ({
  id,
  name,
  author,
  imageUrl,
  onPlay,
  onClick
}) => {
  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onPlay?.();
  };

  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.imageContainer}>
        <div 
          className={styles.image}
          style={{ backgroundImage: `url(${imageUrl})` }}
        >
          <button 
            className={styles.playButton}
            onClick={handlePlayClick}
            aria-label={`Play ${name}`}
          >
            <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 5v14l11-7z"></path>
            </svg>
          </button>
        </div>
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.author}>By {author}</p>
      </div>
    </div>
  );
};
