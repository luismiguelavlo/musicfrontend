import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlaylistImageUpload } from '../components/PlaylistImageUpload';
import { PlaylistNameInput } from '../components/PlaylistNameInput';
import { SongSearchInput } from '../components/SongSearchInput';
import { useCreatePlaylist } from '../hooks/useCreatePlaylist';
import styles from './CreatePlaylistPage.module.css';

export const CreatePlaylistPage: React.FC = () => {
  const navigate = useNavigate();
  const [playlistName, setPlaylistName] = useState('');
  const [playlistImage, setPlaylistImage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSongs, setSelectedSongs] = useState<string[]>([]);

  const { createPlaylist, isCreating } = useCreatePlaylist();

  const handleCreatePlaylist = async () => {
    if (!playlistName.trim()) {
      alert('Please enter a playlist name');
      return;
    }

    try {
      const playlistId = await createPlaylist({
        name: playlistName,
        imageUrl: playlistImage,
        songIds: selectedSongs
      });

      // Navigate to the new playlist
      navigate(`/playlist/${playlistId}`);
    } catch (error) {
      console.error('Failed to create playlist:', error);
      alert('Failed to create playlist. Please try again.');
    }
  };

  const handleImageSelect = (imageUrl: string) => {
    setPlaylistImage(imageUrl);
  };

  const handleSongSelect = (songId: string) => {
    setSelectedSongs(prev => 
      prev.includes(songId) 
        ? prev.filter(id => id !== songId)
        : [...prev, songId]
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Create New Playlist</h1>
          <p className={styles.subtitle}>Craft your perfect mix for any mood or moment.</p>
        </div>

        {/* Playlist Info Section */}
        <div className={styles.playlistInfoSection}>
          <div className={styles.imageSection}>
            <PlaylistImageUpload
              currentImage={playlistImage}
              onImageSelect={handleImageSelect}
            />
          </div>
          <div className={styles.nameSection}>
            <PlaylistNameInput
              value={playlistName}
              onChange={setPlaylistName}
              placeholder="My Awesome Playlist"
            />
            <p className={styles.nameHint}>Give your playlist a catchy name.</p>
          </div>
        </div>

        {/* Song Search Section */}
        <div className={styles.songSearchSection}>
          <h3 className={styles.sectionTitle}>Let's add some songs</h3>
          <SongSearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search for songs or artists..."
            onSongSelect={handleSongSelect}
            selectedSongs={selectedSongs}
          />
        </div>

        {/* Create Button */}
        <div className={styles.createButtonSection}>
          <button
            className={styles.createButton}
            onClick={handleCreatePlaylist}
            disabled={isCreating || !playlistName.trim()}
          >
            <span className={styles.buttonIcon}>
              <svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg">
                <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/>
              </svg>
            </span>
            <span className={styles.buttonText}>
              {isCreating ? 'Creating...' : 'Create Playlist'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
