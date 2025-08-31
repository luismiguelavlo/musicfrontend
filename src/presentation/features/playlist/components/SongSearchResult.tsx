import React from 'react';
import styles from './SongSearchResult.module.css';

interface Song {
  id: string;
  title: string;
  artist: string;
  albumArt: string;
  duration: string;
}

interface SongSearchResultProps {
  song: Song;
  isSelected: boolean;
  onSelect: (songId: string) => void;
}

export const SongSearchResult: React.FC<SongSearchResultProps> = ({
  song,
  isSelected,
  onSelect
}) => {
  const handleClick = () => {
    onSelect(song.id);
  };

  return (
    <div 
      className={`${styles.resultItem} ${isSelected ? styles.selected : ''}`}
      onClick={handleClick}
    >
      <div className={styles.songInfo}>
        <div 
          className={styles.albumArt}
          style={{ backgroundImage: `url(${song.albumArt})` }}
        />
        <div className={styles.songDetails}>
          <p className={styles.songTitle}>{song.title}</p>
          <p className={styles.songArtist}>{song.artist}</p>
        </div>
      </div>
      
      <div className={styles.songActions}>
        <span className={styles.duration}>{song.duration}</span>
        <div className={styles.selectIndicator}>
          {isSelected ? (
            <svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg">
              <path d="M9,20.42L2.79,14.21L5.62,11.38L9,14.77L18.88,4.88L21.71,7.71L9,20.42Z"/>
            </svg>
          ) : (
            <svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg">
              <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/>
            </svg>
          )}
        </div>
      </div>
    </div>
  );
};
