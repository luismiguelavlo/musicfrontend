import React from 'react';
import { useParams } from 'react-router-dom';
import { PlaylistHeader } from '../components/PlaylistHeader';
import { PlaylistControls } from '../components/PlaylistControls';
import { SongTable } from '../components/SongTable';
import styles from './PlaylistPage.module.css';

// Datos de ejemplo para diferentes playlists
const playlistDataMap: Record<string, any> = {
  'liked-songs': {
    title: 'Liked Songs',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqLKls3KJLKobBe_scnDzvdVjV5KP2F3-fnSeKak7HdvYSQt4ki17eY2duaPDv9MAAVfNSHTxFng-o8aCDzMooYMS7Ewyk6cd6jHVXCVPoQDITmtvh4hkBzPgetkYLCF8R5APzHEI72E4TAOwQ9t_KqasNXENedcxoR-DOXReNR-C9S34CDJCsPFGEn3JGEgaaoscSzHhgf6OMCA0FP8BG2y0s8qPGF-DOjFfqq7MPwJHKWiiY3-67M_UI2s_FnJmPYNoH15nEew',
    author: 'Sophia',
    songCount: 127,
    duration: '8 hr 23 min'
  },
  'pop-mix': {
    title: 'Pop Mix',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3flIaiuUqsX-eB4aoShT3muMlMc1JM26SVn9jgFiFx3VTNH1bXAXHQ88Y7jh5LL7PyBPPHwA9EiXEU4p94y719XS938qhtZyvxgI7axrsapKj7BYG39wPXh9_PaEZecFR0JPMtjk4lBoh8sq4L6R1iVjZzDih6E68JeVoeg6vUE0QyspgwU23KPG5KNBZcadCAK_74ILRJC2fMXzWJAEXzkHNByvPlGO0-dBwMzcBJPPE1CQ87JJOoNngGvQsvKJtMAPs2yuDtw',
    author: 'Sophia',
    songCount: 45,
    duration: '2 hr 15 min'
  },
  'chill-mix': {
    title: 'Chill Mix',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDe_rMITfRjQd9ya5XWj1G2nq1XFXaXYFR2Yp5lYkrNcjFPYqs5cM2uJaMNZhRt3MghXtXHlL5KDMFbAdC3b6M0ly7Mfxf3ccrQekViERhPyx1uMjagr-chXUK3RvDpxcIYggrMWxLduz8S_77JMruNQA94kOLUTrM0ycWrzjJ-zmO0AyOwKeelHbRM2N9I2HPJSugACEYWi2rmWSWxtAf0lmusADzd_coAMiKde2-Pe487Z3-sDH4UAwbX7JhaKSM8StyW4TXEsQ',
    author: 'Sophia',
    songCount: 32,
    duration: '1 hr 48 min'
  },
  'taylor-swift': {
    title: 'This Is Taylor Swift',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0pNdeoCUbMY8AkwYpo4nvh74eOwqsFIhtanoJRUW2e8mAeKWsYLvBrKMOPO4817SuC-Nvi87lk94fuE73IvP0Tx1-HE3wHt4ZjJ4_e2gBF2QnkQ63jMuhVNIN96tNHlcX4qIW81PqvhqtinoZZNpG4f9h2nQHOG-PBoX_NKLuoRnGUngDNaF-8DpD1IbrS1H8m7yUFKFgSfAl66eiVLIdNYK-Y8REU7sAn3VkKhDozSzqEsl2Oq1DLkvNgGDJdblCkUfAcqUGLQ',
    author: 'Spotify',
    songCount: 89,
    duration: '5 hr 12 min'
  },
  'top-songs-2023': {
    title: 'Top Songs 2023',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCX-a1sNpnsV0n0JrSnKpLRYx9iYC1To7OC3-0R3vWYNllryeZdkj0Zl9F_cDCePrU6oqOP-jJU_ZUMbkE4xx7y8fthN7O7_lcgRy9bXfN54rplsgo_wahj_AFsjqgbB7bBuxwU7sOoKOFKjE0KiWtotyY2a5ax_qXJRJTEe2_UcIe3ZXM_Qz6X-bIGubUIUItAgRvbZOdW3xlA6QXMRibT4HLXYu-ORyRNP-6OhQmzv8yCudv-eacHosrIw9ZH2uFadtWLzNdSNw',
    author: 'Spotify',
    songCount: 100,
    duration: '6 hr 30 min'
  },
  'drake': {
    title: 'This Is Drake',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7EzWI7qUP5TmGstR8U5FJUi21aXThqytxZK8TZXoZ5pAqmad_8UrxJza-9zh2dNE0RafCQ3eAcuFIjCZedv2bj4xTKnhiojV1RjUOpgKj0PapWQlu4dLRlgp6b8EYAaPOPUidqDCYw0aCK7iXTFuiCgM-aIZgoUvbVjypv-UiunIBaj0Bpjn7XvQJ8OjU_6YJYZK-ZnkvdeZbeSEnH3CGEwk_CgmAQZ-iSeE5TgW2YULOA4zp-qt4T7JI-fWJ3eucDT92l4vN4A',
    author: 'Spotify',
    songCount: 67,
    duration: '3 hr 45 min'
  }
};

// Datos de ejemplo para las canciones
const songs = [
  {
    id: '1',
    number: 1,
    title: 'Song Title 1',
    artist: 'Artist Name',
    album: 'Album Name 1',
    albumArt: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0gjMygAv7PIqk2uQzp20sxbHIJ14hf3WswNBQx0KWIgvJA1FH3QrHC5-S-SoGuD3htv-10kZQcUD40-W8Fl4pwKVKF-BvqO7wksLBJbLH4S_vw5AZ4iILMLQJSn10PS_ZLhFo6XjGL3wTZPm9NQFFdtbAHniHy6yUjS75wIbKq-65Qf0W5Dh4WZzhQDuKn5LmiAKNdh15pH62sP6-9E8088crfRq7oCD4HdCN907jn8sJWWwiaCQSc9lCky6HXvgt0e75-F2U6A',
    dateAdded: '2023-01-15',
    duration: '3:45'
  },
  {
    id: '2',
    number: 2,
    title: 'Song Title 2',
    artist: 'Artist Name',
    album: 'Album Name 2',
    albumArt: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLGIXE1rdrBIWxhdTKtpP4rXUK7znVvndMj4t6cvp8pE_wzB-yO3SihPSq7Ax41pbJgyiOMZbA0Od0pwZ1S1hkQ95L2hKFCMb7hdcm0FNPJTwg5qi2wrS_JHIKAmXX2Iijq28Ac-3SP59ilx_o_X5jm41ZljPQv9Eoi9WyIXFpkr9DyRpqbMZeedCo8NjQbSMse_HpQ4mQH0EhjdFw5neT0ScNY8mJyq15oSsQc74kicwAO-dAupInxwvT1uraDW4jUypDtGqS_A',
    dateAdded: '2023-01-15',
    duration: '4:20'
  },
  {
    id: '3',
    number: 3,
    title: 'Song Title 3',
    artist: 'Artist Name',
    album: 'Album Name 3',
    albumArt: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBJFPDh8y23dV3SHyQJZ62hlKIBTCyn0ARPAHPIQKzyF5KEO89vphVmzYiFqjDce7rL7uA1LUA-E5WfXcUbB_bn99RfDVzRD5NiPStAC86yJGl4si7ouLDqLC1lF_XuRUxaqFEein5uLpmIwYP1BW9he_tY3EdpPj8xrBWlnwjXxRX5mQQbvfnFgvZZpV7guZA3PbR2ld27fd8nahm6vURYr5PZzsI0V-vQ8RBRq8dP-lyMBklusJtJQA7zF6IO3ayk8-8sImmoA',
    dateAdded: '2023-01-15',
    duration: '2:55'
  },
  {
    id: '4',
    number: 4,
    title: 'Song Title 4',
    artist: 'Artist Name',
    album: 'Album Name 4',
    albumArt: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuZoT-hkamYACY0fmv7pZ_mAMuFlgJVlyNi-NSRRkgO-wSQ0emSuBy3vZg7etF9diSmLSQf1mVz1qV1GXqQ4CGXVL2tbasLNJmOTU4nij6ibz7Zz2UQbVYqQkXYWCe8_pu5wDWPDED5yCzECdMXfogLXN-Jq2lQzmb87CDk4cS0SGwLpO4ym_tKJwyMF716nF173wCFQ5oIt9zCCRcGLtVxMngrYjRoTwuq-Gjn89pbtmsFy3wLxWf3NV0uwtUZLUdhtBweSXIbg',
    dateAdded: '2023-01-15',
    duration: '3:10'
  },
  {
    id: '5',
    number: 5,
    title: 'Song Title 5',
    artist: 'Artist Name',
    album: 'Album Name 5',
    albumArt: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkYSCo8hTul6eWQqaNkFF7L_F9jV78lBv4gZVMAHz0lnVQD0P-AVAduOKF298X3aHb0aVdPrwonpGmNIJdHF4xY-BA9U_NBNhrhBuIr5Mq65Ndf3T9ALu9E3cW_47rzTdxJRIJYsNp5GNXQlnlBGtibHR2RY0OHPBpBb949XCpGaLfQmwHGvCwbsLAb1qCo6z-nMavp_zh0Pv0pl4WaVPAT7xG6Ve7rbaqbNSjbLV7kuxxB-Hvj22M_wxjO4IiV869R3ClnbR80g',
    dateAdded: '2023-01-15',
    duration: '3:30'
  },
  {
    id: '6',
    number: 6,
    title: 'Song Title 6',
    artist: 'Artist Name',
    album: 'Album Name 6',
    albumArt: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBV0fT78k02ni5EnjPZ5kAQpR1S2x3Bc8UMK4DGpxnB3h-vNC_746gxjyKapYxKtaCu1R1gqxZVCru52xE9ifs0jUzBlpCUHYPRcZAev-HOgIsXaZsg_A5uJRd4Bma9u0scKrjzS7IiDtcw38rQ_OXalNRPNmxfVpdD1KdhxxPr_plC6UPTKhpiBxNnwILOJms1TCOklTuodRC8jiXGLwt3f__saETbnGBPAfsbILjvI0mpH7u-0zD0WEi4AEmrbOYJlzxg3UyZYg',
    dateAdded: '2023-01-15',
    duration: '4:05'
  },
  {
    id: '7',
    number: 7,
    title: 'Song Title 7',
    artist: 'Artist Name',
    album: 'Album Name 7',
    albumArt: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDipPQoABBNgDzBJHYFPuds8CZPa_6arsdjc4STX6_1Cc-rjFDjArgcPYOnyffpXOqR3EWF5AgR-Y0lGBkv3wC7xbaVPvd1CF46AUSkqKOeAM2v0b_ld2LrcnmRaJxOhMNyysbHH93AmFLd6q1qsEAZl11FE5IGoK8g4TtFMSPaz2AgSC_8I5bPyjzd6tlYzhjHJZXzMPovh7d0yh1PqBjmPyC67QIhRHiCdH05LqJkuwYBwQJDJ4XEf0l-CzDKvzQ4v4AoMvEWNQ',
    dateAdded: '2023-01-15',
    duration: '3:50'
  }
];

export const PlaylistPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  // Obtener datos de la playlist basado en el ID
  const playlistData = playlistDataMap[id || ''] || {
    title: 'My Playlist #1',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAB4kNAKBdsc0iGIBwvZ1x_15qAtOIkLKJZJFiIZ_iGy1vx-eug43ddSQ4j9uX7ImFCe4w7FJ9RiVd9FwF-xZYLcShqiVHAgzOpBWVsZwa7b5kdO9jcin596bk4pVWlfSD9bzAvAMmSDqhUKLH1Ioog15VCH3VRkLm7qIGajdg0gIFLDI-rg7fbrnMukKBq6afPMEvwXnBSgr6yNr4s6x4slJWrgzHCo7hGSm9MjjyFuhMJlOuX1VF920W5aHuTpZFO1JlM51wy5Q',
    author: 'Sophia',
    songCount: 10,
    duration: '35 min 20 sec'
  };

  return (
    <div className={styles.container}>
      <PlaylistHeader 
        title={playlistData.title}
        imageUrl={playlistData.imageUrl}
        author={playlistData.author}
        songCount={playlistData.songCount}
        duration={playlistData.duration}
      />
      <PlaylistControls />
      <SongTable songs={songs} />
    </div>
  );
};
