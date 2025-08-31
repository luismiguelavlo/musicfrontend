import React from 'react';
import { FavoritesTable } from '../components';
import { useFavorites } from '../hooks';
import styles from './FavoritesPage.module.css';

export const FavoritesPage: React.FC = () => {
  const {
    songs,
    totalSongs,
    totalDuration,
    handlePlayAll,
    handleShuffle,
    handleRemoveFromFavorites
  } = useFavorites();

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        {/* Header Section */}
        <div className={styles.header}>
          <div className={styles.playlistInfo}>
            <div className={styles.playlistImage}>
              <svg className={styles.heartIcon} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
              </svg>
            </div>
            <div className={styles.playlistDetails}>
              <p className={styles.playlistType}>Playlist</p>
              <h1 className={styles.playlistTitle}>Favorites Songs</h1>
              <p className={styles.playlistStats}>{totalSongs} songs, {totalDuration}</p>
            </div>
          </div>
        </div>

        {/* Controls Section */}
        <div className={styles.controls}>
          <button className={styles.playButton} onClick={handlePlayAll}>
            <svg className={styles.playIcon} fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"></path>
            </svg>
          </button>
          <button className={styles.shuffleButton} onClick={handleShuffle}>
            <svg className={styles.shuffleIcon} fill="currentColor" viewBox="0 0 256 256">
              <path d="M237.66,178.34a8,8,0,0,1,0,11.32l-24,24a8,8,0,0,1-11.32-11.32L212.69,192H200.94a72.12,72.12,0,0,1-58.59-30.15l-41.72-58.4A56.1,56.1,0,0,0,55.06,80H32a8,8,0,0,1,0-16H55.06a72.12,72.12,0,0,1,58.59,30.15l41.72,58.4A56.1,56.1,0,0,0,200.94,176h11.75l-10.35-10.34a8,8,0,0,1,11.32-11.32ZM143,107a8,8,0,0,0,11.16-1.86l1.2-1.67A56.1,56.1,0,0,1,200.94,80h11.75L202.34,90.34a8,8,0,0,0,11.32,11.32l24-24a8,8,0,0,0,0-11.32l-24-24a8,8,0,0,0-11.32,11.32L212.69,64H200.94a72.12,72.12,0,0,0-58.59,30.15l-1.2,1.67A8,8,0,0,0,143,107Zm-30,42a8,8,0,0,0-11.16,1.86l-1.2,1.67A56.1,56.1,0,0,1,55.06,176H32a8,8,0,0,0,0,16H55.06a72.12,72.12,0,0,0,58.59-30.15l1.2-1.67A8,8,0,0,0,113,149Z"></path>
            </svg>
          </button>
        </div>

        {/* Songs Table */}
        <div className={styles.tableSection}>
          <FavoritesTable 
            songs={songs} 
            onRemoveFromFavorites={handleRemoveFromFavorites}
          />
        </div>
      </div>
    </div>
  );
};
