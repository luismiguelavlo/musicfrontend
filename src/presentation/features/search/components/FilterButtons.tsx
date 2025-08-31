import React from 'react';
import styles from './FilterButtons.module.css';

export type FilterType = 'all' | 'genres' | 'artists' | 'songs';

interface FilterButtonsProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const filters = [
  { id: 'genres' as FilterType, label: 'Genres' },
  { id: 'artists' as FilterType, label: 'Artists' },
  { id: 'songs' as FilterType, label: 'Songs' }
];

export const FilterButtons: React.FC<FilterButtonsProps> = ({
  activeFilter,
  onFilterChange
}) => {
  return (
    <div className={styles.container}>
      <div className={styles.buttonsWrapper}>
        {filters.map((filter) => (
          <button
            key={filter.id}
            className={`${styles.filterButton} ${activeFilter === filter.id ? styles.active : ''}`}
            onClick={() => onFilterChange(filter.id)}
          >
            <span className={styles.buttonText}>{filter.label}</span>
            <div className={styles.dropdownIcon}>
              <svg fill="currentColor" height="20" viewBox="0 0 256 256" width="20" xmlns="http://www.w3.org/2000/svg">
                <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"></path>
              </svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
