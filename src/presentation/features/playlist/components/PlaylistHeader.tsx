import React from 'react';
import styles from './PlaylistHeader.module.css';

interface PlaylistHeaderProps {
  title: string;
  imageUrl: string;
  author: string;
  songCount: number;
  duration: string;
}

export const PlaylistHeader: React.FC<PlaylistHeaderProps> = ({
  title,
  imageUrl,
  author,
  songCount,
  duration
}) => {
  return (
    <header className={styles.header}>
      <div 
        className={styles.playlistImage}
        style={{ backgroundImage: `url("${imageUrl}")` }}
      />
      <div className={styles.playlistInfo}>
        <span className={styles.playlistType}>Playlist</span>
        <h1 className={styles.playlistTitle}>{title}</h1>
        <p className={styles.playlistMeta}>
          <span className={styles.author}>{author}</span> • {songCount} songs, {duration}
        </p>
      </div>
    </header>
  );
};
