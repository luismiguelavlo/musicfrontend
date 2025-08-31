import React, { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../../../store/hooks';
import { 
  setVolume, 
  toggleShuffle, 
  toggleRepeat 
} from '../store/playerSlice';
import { 
  togglePlayPause, 
  initializeAudioCallbacks 
} from '../store/playerThunks';
import { audioService } from '../services/audioService';
import styles from './MusicPlayer.module.css';

export const MusicPlayer: React.FC = () => {
  const dispatch = useAppDispatch();
  const { currentSong, isPlaying, volume } = useAppSelector(
    (state) => state.player
  );

  useEffect(() => {
    dispatch(initializeAudioCallbacks());
  }, [dispatch]);

  const handlePlayPause = () => {
    dispatch(togglePlayPause());
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number(e.target.value);
    dispatch(setVolume(newVolume));
    audioService.setVolume(newVolume);
  };

  const handleShuffle = () => {
    dispatch(toggleShuffle());
  };

  const handleRepeat = () => {
    dispatch(toggleRepeat());
  };

  if (!currentSong) {
    return null;
  }

  return (
    <div className={styles.player}>
      <div className={styles.container}>
        <div className={styles.content}>
          {/* Song Info */}
          <div className={styles.songInfo}>
            <img 
              src={currentSong.albumArt} 
              alt={currentSong.title}
              className={styles.albumArt}
            />
            <div className={styles.songDetails}>
              <p className={styles.songTitle}>{currentSong.title}</p>
              <p className={styles.songArtist}>{currentSong.artist}</p>
            </div>
            <button className={styles.favoriteButton}>
              <span className="material-icons text-xl">favorite_border</span>
            </button>
          </div>

          {/* Controls */}
          <div className={styles.controls}>
            <div className={styles.controlButtons}>
              <button 
                onClick={handleShuffle}
                className={`${styles.controlButton} ${styles.shuffle}`}
              >
                <span className="material-icons">shuffle</span>
              </button>
              <button className={`${styles.controlButton} ${styles.previous}`}>
                <span className="material-icons">skip_previous</span>
              </button>
              <button onClick={handlePlayPause} className={styles.playButton}>
                <span className="material-icons">
                  {isPlaying ? 'pause' : 'play_arrow'}
                </span>
              </button>
              <button className={`${styles.controlButton} ${styles.next}`}>
                <span className="material-icons">skip_next</span>
              </button>
              <button 
                onClick={handleRepeat}
                className={`${styles.controlButton} ${styles.repeat}`}
              >
                <span className="material-icons">repeat</span>
              </button>
            </div>
            
            {/* Progress Bar */}
            <div className={styles.progressContainer}>
              <p className={styles.progressTime}>1:17</p>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: '50%' }} />
              </div>
              <p className={styles.progressTime}>2:23</p>
            </div>
          </div>

          {/* Volume Section */}
          <div className={styles.volumeSection}>
            <button className={styles.playlistButton}>
              <span className="material-icons">playlist_play</span>
            </button>
            <button className={styles.volumeButton}>
              <span className="material-icons">volume_up</span>
            </button>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={handleVolumeChange}
              className={styles.volumeSlider}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
