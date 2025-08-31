import React from 'react';
import styles from './PlaylistNameInput.module.css';

interface PlaylistNameInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const PlaylistNameInput: React.FC<PlaylistNameInputProps> = ({
  value,
  onChange,
  placeholder = "My Awesome Playlist"
}) => {
  return (
    <div className={styles.container}>
      <label className={styles.label} htmlFor="playlist-name">
        Playlist Name
      </label>
      <input
        id="playlist-name"
        className={styles.input}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={100}
      />
    </div>
  );
};
