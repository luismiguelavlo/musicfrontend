import React from 'react';
import { useAppDispatch } from '../../../store/hooks';
import { playSong } from '../../song/store/playerThunks';
import styles from './SongRow.module.css';

interface SongRowProps {
  id: string;
  number: number;
  title: string;
  artist: string;
  imageUrl: string;
  duration: string;
}

export const SongRow: React.FC<SongRowProps> = ({
  id,
  number,
  title,
  artist,
  imageUrl,
  duration
}) => {
  const dispatch = useAppDispatch();

  const handleClick = () => {
    dispatch(playSong({
      id,
      title,
      artist,
      albumArt: imageUrl,
      audioUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3',
      duration
    }));
  };

  return (
    <div className={styles.row} onClick={handleClick}>
      <div className={styles.numberContainer}>
        <span className={styles.number}>{number}</span>
        <div 
          className={styles.albumArt}
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
      </div>
      <div className={styles.songInfo}>
        <p className={styles.title}>{title}</p>
        <p className={styles.artist}>{artist}</p>
      </div>
      <p className={styles.duration}>{duration}</p>
    </div>
  );
};
