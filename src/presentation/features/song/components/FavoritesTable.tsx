import React from 'react';
import { useAppDispatch } from '../../../store/hooks';
import { playSong } from '../store/playerThunks';
import styles from './FavoritesTable.module.css';

interface Song {
  id: string;
  number: number;
  title: string;
  artist: string;
  album: string;
  albumArt: string;
  dateAdded: string;
  duration: string;
}

interface FavoritesTableProps {
  songs: Song[];
  onRemoveFromFavorites?: (songId: string) => void;
}

export const FavoritesTable: React.FC<FavoritesTableProps> = ({ 
  songs, 
  onRemoveFromFavorites 
}) => {
  const dispatch = useAppDispatch();

  const handlePlaySong = (song: Song) => {
    dispatch(playSong({
      id: song.id,
      title: song.title,
      artist: song.artist,
      albumArt: song.albumArt,
      audioUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3',
      duration: song.duration
    }));
  };

  const handleRemoveFromFavorites = (e: React.MouseEvent, songId: string) => {
    e.stopPropagation();
    onRemoveFromFavorites?.(songId);
  };

  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr className={styles.tableHeader}>
            <th className={styles.headerNumber}>#</th>
            <th className={styles.headerTitle}>Title</th>
            <th className={styles.headerAlbum}>Album</th>
            <th className={styles.headerDate}>Date Added</th>
            <th className={styles.headerDuration}>
              <svg className={styles.clockIcon} fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>
                <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
              </svg>
            </th>
            <th className={styles.headerActions}></th>
          </tr>
        </thead>
        <tbody>
          {songs.map((song) => (
            <tr 
              key={song.id} 
              className={styles.row} 
              onClick={() => handlePlaySong(song)}
            >
              <td className={styles.number}>{song.number}</td>
              <td className={styles.titleCell}>
                <div className={styles.songInfo}>
                  <img 
                    className={styles.albumArt} 
                    src={song.albumArt} 
                    alt={`${song.title} album art`}
                  />
                  <div className={styles.songDetails}>
                    <p className={styles.songTitle}>{song.title}</p>
                    <p className={styles.songArtist}>{song.artist}</p>
                  </div>
                </div>
              </td>
              <td className={styles.album}>{song.album}</td>
              <td className={styles.dateAdded}>{song.dateAdded}</td>
              <td className={styles.duration}>{song.duration}</td>
              <td className={styles.actions}>
                <button
                  className={styles.removeButton}
                  onClick={(e) => handleRemoveFromFavorites(e, song.id)}
                  title="Remove from favorites"
                >
                  <svg className={styles.removeIcon} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                  </svg>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
