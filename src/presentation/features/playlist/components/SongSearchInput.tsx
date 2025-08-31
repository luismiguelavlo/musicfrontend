import React, { useState, useEffect } from 'react';
import { SongSearchResult } from './SongSearchResult';
import styles from './SongSearchInput.module.css';

interface Song {
  id: string;
  title: string;
  artist: string;
  albumArt: string;
  duration: string;
}

interface SongSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onSongSelect: (songId: string) => void;
  selectedSongs: string[];
}

// Mock data for songs
const mockSongs: Song[] = [
  {
    id: '1',
    title: 'Midnight Serenade',
    artist: 'Olivia Carter',
    albumArt: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNDxiuUAlzE28wwMmxfFwXPuGGFOggKpMugkrHMF0daR0saRJ1HTE6wxbso0g9PcV6IIoaUcYIHmW2NGS3ok9lHGhaNHkFo5NiNn-3z9SAmXc1p71zsPbJ4XxgsT6WnzHu7iTH-Q8uGIiry-nlIhUQJ4E2y3xHsMIo7xv3b1x26lF76Wz8tkm7pCjFRMZnZDM6-EMxEDIKyvrBHfL36z4NuvYS1DGMgmgOzBalwzHPoIshx8eNdRHbrE2SrA6dRRBVGToKb4qt1g',
    duration: '3:45'
  },
  {
    id: '2',
    title: 'City Lights',
    artist: 'Olivia Carter',
    albumArt: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGG5WwjQ9NyDMND1NNxseiJXn7RYMqZU9Tq50ET0DERxxpkb7dQfjyoBif2BL4rZUEC-f_WgQ2H9jH11AnmZ8TfBmudKeYaeSK2az9V7lz0X6fTvnpIXILzT6KszWWFWMs-r1SUMlTFhZ8Aa0t43zvJtiLcpswMxfRckZFEXW_tq6r-pUzZOvq5Lqc8vxxbUKQK-9IgQRp494Q-tJsPrjQlRax1Ai49rqACB-Vf3ViuDpzoRx1ojYKJe0aoEEPQaYRqPP4l-5FBg',
    duration: '4:12'
  },
  {
    id: '3',
    title: 'Rainy Days',
    artist: 'Olivia Carter',
    albumArt: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCe8ADJ0VM5RxUsWXpN2PmXhVt5lU1zpQuBIdR4IEQ_hF5xPixPyfu598GtnNehLT6Kq3MrgNs8cn4yuXlOpk-2NuYGyMz-4q_o2d-ixp9z4AL2tDEKoBjBizgGqqLQmQI8aP5T6a_VWcE3tLGgki3Yu1Fj5RHKPCfp7K1N2ceyf8nPr_TzDP_B6I2YNYLM2kwTpM8feb0EhPcR11MXTmzDcQQHWI7-pf2ePLFflaNVDXj22IH3I3UICmuU4p4gc9U27eJ2L2fPVA',
    duration: '3:28'
  }
];

export const SongSearchInput: React.FC<SongSearchInputProps> = ({
  value,
  onChange,
  placeholder = "Search for songs or artists...",
  onSongSelect,
  selectedSongs
}) => {
  const [searchResults, setSearchResults] = useState<Song[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // Filter songs based on search query
  useEffect(() => {
    if (value.trim()) {
      setIsSearching(true);
      const timer = setTimeout(() => {
        const filtered = mockSongs.filter(song =>
          song.title.toLowerCase().includes(value.toLowerCase()) ||
          song.artist.toLowerCase().includes(value.toLowerCase())
        );
        setSearchResults(filtered);
        setIsSearching(false);
        setShowResults(true);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setSearchResults([]);
      setShowResults(false);
    }
  }, [value]);

  const handleSongClick = (songId: string) => {
    onSongSelect(songId);
  };

  return (
    <div className={styles.container}>
      <div className={styles.searchContainer}>
        <div className={styles.searchIcon}>
          <svg fill="currentColor" height="20" viewBox="0 0 256 256" width="20" xmlns="http://www.w3.org/2000/svg">
            <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
          </svg>
        </div>
        <input
          className={styles.searchInput}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      </div>

      {/* Search Results */}
      {showResults && (
        <div className={styles.resultsContainer}>
          {isSearching ? (
            <div className={styles.loading}>Searching...</div>
          ) : searchResults.length > 0 ? (
            <div className={styles.resultsList}>
              {searchResults.map((song) => (
                <SongSearchResult
                  key={song.id}
                  song={song}
                  isSelected={selectedSongs.includes(song.id)}
                  onSelect={handleSongClick}
                />
              ))}
            </div>
          ) : value.trim() && (
            <div className={styles.noResults}>No songs found</div>
          )}
        </div>
      )}

      {/* Selected Songs Count */}
      {selectedSongs.length > 0 && (
        <div className={styles.selectedCount}>
          {selectedSongs.length} song{selectedSongs.length !== 1 ? 's' : ''} selected
        </div>
      )}
    </div>
  );
};
