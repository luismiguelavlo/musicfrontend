import React from 'react';
import { FilterType } from './FilterButtons';
import { ArtistCard } from './ArtistCard';
import { SongRow } from './SongRow';
import styles from './SearchResults.module.css';

interface SearchResult {
  id: string;
  type: 'artist' | 'song';
  title: string;
  subtitle: string;
  imageUrl: string;
  duration?: string;
}

interface SearchResultsProps {
  results: SearchResult[];
  isLoading: boolean;
  activeFilter: FilterType;
}

export const SearchResults: React.FC<SearchResultsProps> = ({
  results,
  isLoading,
  activeFilter
}) => {
  // Si no hay consulta de búsqueda, mostrar estado inicial
  if (!results.length && !isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.initialState}>
          <div className={styles.searchIcon}>
            <svg fill="currentColor" height="64" viewBox="0 0 256 256" width="64" xmlns="http://www.w3.org/2000/svg">
              <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
            </svg>
          </div>
          <h3 className={styles.initialTitle}>Search for your favorite music</h3>
          <p className={styles.initialSubtitle}>Find artists, songs, and playlists</p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading...</div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <svg fill="currentColor" height="48" viewBox="0 0 256 256" width="48" xmlns="http://www.w3.org/2000/svg">
              <path d="M128,56A72,72,0,1,0,200,128,72.08,72.08,0,0,0,128,56Zm0,128a56,56,0,1,1,56-56A56.06,56.06,0,0,1,128,184Z"></path>
            </svg>
          </div>
          <h3 className={styles.emptyTitle}>No results found</h3>
          <p className={styles.emptySubtitle}>Try searching for something else</p>
        </div>
      </div>
    );
  }

  const artists = results.filter(result => result.type === 'artist');
  const songs = results.filter(result => result.type === 'song');

  return (
    <div className={styles.container}>
      {/* Top Results - Artists */}
      {artists.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Top results</h2>
          <div className={styles.artistsGrid}>
            {artists.map((artist) => (
              <ArtistCard
                key={artist.id}
                id={artist.id}
                name={artist.title}
                type={artist.subtitle}
                imageUrl={artist.imageUrl}
              />
            ))}
          </div>
        </div>
      )}

      {/* Songs */}
      {songs.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Songs</h2>
          <div className={styles.songsList}>
            <div className={styles.songsHeader}>
              <div className={styles.headerNumber}>#</div>
              <div className={styles.headerTitle}>Title</div>
              <div className={styles.headerDuration}>Duration</div>
            </div>
            {songs.map((song, index) => (
              <SongRow
                key={song.id}
                id={song.id}
                number={index + 1}
                title={song.title}
                artist={song.subtitle}
                imageUrl={song.imageUrl}
                duration={song.duration || '0:00'}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
