import React from 'react';
import { PlaylistCard } from '../../../shared/components/Cards/PlaylistCard';
import styles from './HomeSections.module.css';

interface PlaylistData {
  id: string;
  title: string;
  imageUrl: string;
}

const goodEveningPlaylists: PlaylistData[] = [
  {
    id: 'favorites-songs',
    title: 'Favorites Songs',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqLKls3KJLKobBe_scnDzvdVjV5KP2F3-fnSeKak7HdvYSQt4ki17eY2duaPDv9MAAVfNSHTxFng-o8aCDzMooYMS7Ewyk6cd6jHVXCVPoQDITmtvh4hkBzPgetkYLCF8R5APzHEI72E4TAOwQ9t_KqasNXENedcxoR-DOXReNR-C9S34CDJCsPFGEn3JGEgaaoscSzHhgf6OMCA0FP8BG2y0s8qPGF-DOjFfqq7MPwJHKWiiY3-67M_UI2s_FnJmPYNoH15nEew'
  },
  {
    id: 'pop-mix',
    title: 'Pop Mix',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3flIaiuUqsX-eB4aoShT3muMlMc1JM26SVn9jgFiFx3VTNH1bXAXHQ88Y7jh5LL7PyBPPHwA9EiXEU4p94y719XS938qhtZyvxgI7axrsapKj7BYG39wPXh9_PaEZecFR0JPMtjk4lBoh8sq4L6R1iVjZzDih6E68JeVoeg6vUE0QyspgwU23KPG5KNBZcadCAK_74ILRJC2fMXzWJAEXzkHNByvPlGO0-dBwMzcBJPPE1CQ87JJOoNngGvQsvKJtMAPs2yuDtw'
  },
  {
    id: 'chill-mix',
    title: 'Chill Mix',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDe_rMITfRjQd9ya5XWj1G2nq1XFXaXYFR2Yp5lYkrNcjFPYqs5cM2uJaMNZhRt3MghXtXHlL5KDMFbAdC3b6M0ly7Mfxf3ccrQekViERhPyx1uMjagr-chXUK3RvDpxcIYggrMWxLduz8S_77JMruNQA94kOLUTrM0ycWrzjJ-zmO0AyOwKeelHbRM2N9I2HPJSugACEYWi2rmWSWxtAf0lmusADzd_coAMiKde2-Pe487Z3-sDH4UAwbX7JhaKSM8StyW4TXEsQ'
  }
];

export const GoodEveningSection: React.FC = () => {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Good evening</h2>
      <div className={styles.gridHorizontal}>
        {goodEveningPlaylists.map((playlist) => (
          <PlaylistCard
            key={playlist.id}
            id={playlist.id}
            title={playlist.title}
            imageUrl={playlist.imageUrl}
            variant="horizontal"
          />
        ))}
      </div>
    </section>
  );
};
