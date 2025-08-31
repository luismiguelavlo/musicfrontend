import React from 'react';
import { useAppDispatch } from '../../../store/hooks';
import { playSong } from '../../song/store/playerThunks';
import styles from './SongRow.module.css';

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

interface SongRowProps {
  song: Song;
}

export const SongRow: React.FC<SongRowProps> = ({ song }) => {
  const dispatch = useAppDispatch();

  const handleClick = () => {
    dispatch(playSong({
      id: song.id,
      title: song.title,
      artist: song.artist,
      albumArt: song.albumArt,
      audioUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3',
      duration: song.duration
    }));
  };

  return (
    <tr className={styles.row} onClick={handleClick}>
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
    </tr>
  );
};
