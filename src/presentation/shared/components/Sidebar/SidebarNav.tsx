import React from 'react';
import { NavItem } from './NavItem';
import { useLocation } from 'react-router-dom';
import { ROUTES } from '../../../routes/routeConfig';

const navigationItems = [
  {
    id: 'home',
    label: 'Home',
    icon: (
      <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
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
      <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <circle cx="11" cy="11" r="8"></circle>
        <path d="m21 21-4.3-4.3"></path>
      </svg>
    ),
    path: ROUTES.SEARCH
  },
  {
    id: 'library',
    label: 'Your Library',
    icon: (
      <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
        <path d="M12 5 9.04 7.96"></path>
      </svg>
    ),
    path: ROUTES.LIBRARY
  }
];

export const SidebarNav: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="flex flex-col gap-4">
      {navigationItems.map((item) => (
        <NavItem
          key={item.id}
          label={item.label}
          icon={item.icon}
          isActive={location.pathname === item.path}
          path={item.path}
        />
      ))}
    </nav>
  );
};
