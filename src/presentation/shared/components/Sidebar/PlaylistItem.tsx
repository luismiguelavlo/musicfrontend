import React from 'react';
import styles from './Sidebar.module.css';

interface PlaylistItemProps {
  label: string;
  icon: React.ReactNode;
  href: string;
  iconBg?: 'gray' | 'gradient';
}

export const PlaylistItem: React.FC<PlaylistItemProps> = ({ 
  label, 
  icon, 
  href, 
  iconBg = 'gray' 
}) => {
  const iconClassName = iconBg === 'gradient' 
    ? `${styles.playlistIcon} ${styles.playlistIconGradient}`
    : `${styles.playlistIcon} ${styles.playlistIconGray}`;

  return (
    <a className={styles.playlistItem} href={href}>
      <div className={iconClassName}>
        {icon}
      </div>
      {label}
    </a>
  );
};
