import React from 'react';
import { Sidebar } from '../Sidebar/Sidebar';
import { Header } from '../Header/Header';
import { MusicPlayer } from '../../../features/song/components/MusicPlayer';
import { useAppSelector } from '../../../store/hooks';
import styles from './MainLayout.module.css';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const isOpen = useAppSelector((state) => state.sidebar.isOpen);

  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={`${styles.main} ${isOpen ? styles.mainWithSidebar : styles.mainWithoutSidebar}`}>
        <Header />
        <div className={styles.content}>
          {children}
        </div>
      </main>
      <MusicPlayer />
    </div>
  );
};
