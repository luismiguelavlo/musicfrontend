import React from 'react';
import { PlaylistItem } from './PlaylistItem';

interface PlaylistData {
  id: string;
  label: string;
  icon: React.ReactNode;
  href: string;
  iconBg?: 'gray' | 'gradient';
}

const playlistItems: PlaylistData[] = [
  {
    id: 'create-playlist',
    label: 'Create Playlist',
    href: '#',
    iconBg: 'gray',
    icon: (
      <svg className="size-4" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <line x1="12" x2="12" y1="5" y2="19"></line>
        <line x1="5" x2="19" y1="12" y2="12"></line>
      </svg>
    )
  },
  {
    id: 'liked-songs',
    label: 'Liked Songs',
    href: '#',
    iconBg: 'gradient',
    icon: (
      <svg className="size-4" fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
      </svg>
    )
  }
];

export const SidebarPlaylists: React.FC = () => {
  return (
    <div className="mt-8">
      {playlistItems.map((item) => (
        <PlaylistItem key={item.id} {...item} />
      ))}
    </div>
  );
};
