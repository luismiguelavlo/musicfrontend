import React from 'react';
import { PlaylistCard, SearchBar, TabNavigation } from '../components';
import { useLibrary } from '../hooks';
import styles from './LibraryPage.module.css';

export const LibraryPage: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    filteredPlaylists,
    tabs,
    handlePlayPlaylist,
    handleOpenPlaylist
  } = useLibrary();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>Your Library</h1>
          <p className={styles.subtitle}>Playlists, artists, albums, podcasts, and audiobooks</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <TabNavigation
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Search Bar */}
      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
      />

      {/* Content */}
      <div className={styles.content}>
        <h2 className={styles.sectionTitle}>
          {activeTab === 'playlists' ? 'Your Playlists' : 'Your Favorites'}
        </h2>
        
        <div className={styles.playlistGrid}>
          {filteredPlaylists.map((playlist) => (
            <PlaylistCard
              key={playlist.id}
              id={playlist.id}
              name={playlist.name}
              author={playlist.author}
              imageUrl={playlist.imageUrl}
              onPlay={() => handlePlayPlaylist(playlist.id)}
              onClick={() => handleOpenPlaylist(playlist.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
