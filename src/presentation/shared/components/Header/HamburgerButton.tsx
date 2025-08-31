import React from 'react';
import { useAppSelector, useAppDispatch } from '../../../store/hooks';
import { toggleSidebar } from '../../store/sidebarSlice';
import styles from './Header.module.css';

export const HamburgerButton: React.FC = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.sidebar.isOpen);

  const handleToggle = () => {
    dispatch(toggleSidebar());
  };

  return (
    <button 
      className={styles.hamburgerButton} 
      onClick={handleToggle}
      style={{ 
        backgroundColor: 'black',
        border: 'none',
        borderRadius: '50%',
        width: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        color: 'white',
        marginRight: '16px'
      }}
    >
      <svg 
        className={styles.hamburgerIcon} 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24" 
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '20px', height: '20px' }}
      >
        {isOpen ? (
          // Icono hamburguesa cuando está abierto
          <>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </>
        ) : (
          // Flecha hacia la derecha cuando está cerrado
          <>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </>
        )}
      </svg>
    </button>
  );
};
