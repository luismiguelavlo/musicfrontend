import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Sidebar.module.css';

interface NavItemProps {
  label: string;
  icon: React.ReactNode;
  path: string;
  isActive?: boolean;
}

export const NavItem: React.FC<NavItemProps> = ({ label, icon, path, isActive = false }) => {
  const className = isActive ? styles.navItem : styles.navItemInactive;

  return (
    <Link className={className} to={path}>
      <span className={styles.navIcon}>{icon}</span>
      {label}
    </Link>
  );
};
