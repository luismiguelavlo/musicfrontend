import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ROUTES } from '../../../routes/routeConfig';
import { useAppSelector, useAppDispatch } from '../../../store/hooks';
import { toggleSidebar } from '../../store/sidebarSlice';
import styles from './Sidebar.module.css';

export const Sidebar: React.FC = () => {
  const isOpen = useAppSelector((state) => state.sidebar.isOpen);
  const dispatch = useAppDispatch();
  const location = useLocation();

  const handleToggle = () => {
    dispatch(toggleSidebar());
  };

  const navigationItems = [
    {
      id: 'home',
      label: 'Home',
      icon: (
        <svg className="size-5" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
      ),
      path: ROUTES.HOME
    },
    {
      id: 'search',
      label: 'Search',
      icon: (
        <svg className="size-5" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" x2="16.65" y1="21" y2="16.65"></line>
        </svg>
      ),
      path: ROUTES.SEARCH
    },
    {
      id: 'library',
      label: 'Your Library',
      icon: (
        <svg className="size-5" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
          <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path>
        </svg>
      ),
      path: ROUTES.LIBRARY
    }
  ];

  const actionItems = [
    {
      id: 'create-playlist',
      label: 'Create Playlist',
      icon: (
        <svg className="size-5" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
          <line x1="12" x2="12" y1="5" y2="19"></line>
          <line x1="5" x2="19" y1="12" y2="12"></line>
        </svg>
      ),
      path: '/create-playlist'
    },
    {
      id: 'favorites-songs',
      label: 'Favorites Songs',
      icon: (
        <svg className="size-5" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
        </svg>
      ),
      path: ROUTES.FAVORITES
    }
  ];

  

  return (
    <aside className={`${styles.sidebar} ${!isOpen ? styles.sidebarCollapsed : ''}`}>
      {/* Mobile Hamburger Button */}
      <button 
        className={styles.mobileHamburgerButton} 
        onClick={handleToggle}
      >
        <svg 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* User Profile */}
      <div className={styles.userProfile}>
        <div className={styles.userAvatar}></div>
        <div>
          <h2 className={styles.userName}>Sophia</h2>
          <p className={styles.userEmail}>sophia@example.com</p>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={styles.nav}>
        {navigationItems.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            className={`${styles.navItem} ${location.pathname === item.path ? styles.navItemActive : ''}`}
          >
            {item.icon}
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Action Items */}
      <div className={styles.actionSection}>
        {actionItems.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            className={styles.navItem}
          >
            {item.icon}
            {item.label}
          </Link>
        ))}
      </div>
    </aside>
  );
};
