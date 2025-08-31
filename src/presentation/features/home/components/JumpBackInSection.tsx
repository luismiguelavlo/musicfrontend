import React from 'react';
import { PlaylistCard } from '../../../shared/components/Cards/PlaylistCard';
import styles from './HomeSections.module.css';

interface PlaylistData {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
}

const jumpBackInPlaylists: PlaylistData[] = [
  {
    id: 'taylor-swift',
    title: 'This Is Taylor Swift',
    subtitle: 'Playlist',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0pNdeoCUbMY8AkwYpo4nvh74eOwqsFIhtanoJRUW2e8mAeKWsYLvBrKMOPO4817SuC-Nvi87lk94fuE73IvP0Tx1-HE3wHt4ZjJ4_e2gBF2QnkQ63jMuhVNIN96tNHlcX4qIW81PqvhqtinoZZNpG4f9h2nQHOG-PBoX_NKLuoRnGUngDNaF-8DpD1IbrS1H8m7yUFKFgSfAl66eiVLIdNYK-Y8REU7sAn3VkKhDozSzqEsl2Oq1DLkvNgGDJdblCkUfAcqUGLQ'
  },
  {
    id: 'top-songs-2023',
    title: 'Top Songs 2023',
    subtitle: 'Playlist',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCX-a1sNpnsV0n0JrSnKpLRYx9iYC1To7OC3-0R3vWYNllryeZdkj0Zl9F_cDCePrU6oqOP-jJU_ZUMbkE4xx7y8fthN7O7_lcgRy9bXfN54rplsgo_wahj_AFsjqgbB7bBuxwU7sOoKOFKjE0KiWtotyY2a5ax_qXJRJTEe2_UcIe3ZXM_Qz6X-bIGubUIUItAgRvbZOdW3xlA6QXMRibT4HLXYu-ORyRNP-6OhQmzv8yCudv-eacHosrIw9ZH2uFadtWLzNdSNw'
  },
  {
    id: 'drake',
    title: 'This Is Drake',
    subtitle: 'Playlist',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7EzWI7qUP5TmGstR8U5FJUi21aXThqytxZK8TZXoZ5pAqmad_8UrxJza-9zh2dNE0RafCQ3eAcuFIjCZedv2bj4xTKnhiojV1RjUOpgKj0PapWQlu4dLRlgp6b8EYAaPOPUidqDCYw0aCK7iXTFuiCgM-aIZgoUvbVjypv-UiunIBaj0Bpjn7XvQJ8OjU_6YJYZK-ZnkvdeZbeSEnH3CGEwk_CgmAQZ-iSeE5TgW2YULOA4zp-qt4T7JI-fWJ3eucDT92l4vN4A'
  }
];

export const JumpBackInSection: React.FC = () => {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitleMedium}>Jump back in</h2>
      <div className={styles.gridVertical}>
        {jumpBackInPlaylists.map((playlist) => (
          <PlaylistCard
            key={playlist.id}
            id={playlist.id}
            title={playlist.title}
            subtitle={playlist.subtitle}
            imageUrl={playlist.imageUrl}
          />
        ))}
      </div>
    </section>
  );
};
