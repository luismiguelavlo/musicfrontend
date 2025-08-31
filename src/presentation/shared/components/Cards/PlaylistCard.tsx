import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PlayButton } from './PlayButton';
import styles from './Cards.module.css';

interface PlaylistCardProps {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl: string;
  variant?: 'horizontal' | 'vertical';
}

export const PlaylistCard: React.FC<PlaylistCardProps> = ({
  id,
  title,
  subtitle,
  imageUrl,
  variant = 'vertical'
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/playlist/${id}`);
  };

  if (variant === 'horizontal') {
    return (
      <div className={styles.playlistCard} onClick={handleClick}>
        <div 
          className={styles.playlistImage}
          style={{ backgroundImage: `url("${imageUrl}")` }}
        />
        <p className={styles.playlistTitle}>{title}</p>
        <PlayButton />
      </div>
    );
  }

  return (
    <div className={styles.playlistCardVertical} onClick={handleClick}>
      <div className={styles.playlistImageVertical}>
        <div 
          style={{ 
            width: '100%',
            height: '100%',
            backgroundImage: `url("${imageUrl}")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            borderRadius: '6px'
          }}
        />
        <PlayButton className={styles.playButtonAbsolute} />
      </div>
      <p className={styles.playlistTitleVertical}>{title}</p>
      {subtitle && (
        <p className={styles.playlistSubtitle}>{subtitle}</p>
      )}
    </div>
  );
};
