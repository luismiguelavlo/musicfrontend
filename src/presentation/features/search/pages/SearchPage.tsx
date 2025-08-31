import React, { useState } from 'react';
import { SearchBar } from '../components/SearchBar';
import { FilterButtons } from '../components/FilterButtons';
import { SearchResults } from '../components/SearchResults';
import { useSearch } from '../hooks/useSearch';
import styles from './SearchPage.module.css';

export const SearchPage: React.FC = () => {
  const {
    searchQuery,
    setSearchQuery,
    activeFilter,
    setActiveFilter,
    searchResults,
    isLoading
  } = useSearch();

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        {/* Main Search Bar */}
        <div className={styles.searchSection}>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search artists, songs, genres"
            showClearButton={true}
          />
        </div>

        {/* Filter Buttons */}
        <div className={styles.filtersSection}>
          <FilterButtons
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
        </div>

        {/* Search Results */}
        <div className={styles.resultsSection}>
          <SearchResults
            results={searchResults}
            isLoading={isLoading}
            activeFilter={activeFilter}
          />
        </div>
      </div>
    </div>
  );
};
