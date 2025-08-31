import { useState, useMemo } from 'react';

interface Song {
  id: string;
  number: number;
  title: string;
  artist: string;
  album: string;
  albumArt: string;
  dateAdded: string;
  duration: string;
}

const mockFavoriteSongs: Song[] = [
  {
    id: '1',
    number: 1,
    title: 'Midnight Serenade',
    artist: 'Luna',
    album: 'Echoes of the Night',
    albumArt: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzv7VQwrW7VoWcvnSU6-k5IKSbOuhUCl3dJHLJGoEQadWj2-zHL7CbE9B1n71jSHe3TppYQkt3VpPWw25N0g0tbVXA3lixKTDw6G-6puaaCY_L1geo62Jm2jOFKMrcyR2tt71cPDa3YnPLOLvWOwWVqqBDB6Tql0RH1C1l-8WOlPxTrgY3M4wHj9obXtA5WePmnxnnBvW94XiLT5fdhDJCLhaW89tlaxSTrs-QLIx158xylW57M4iqKwN0nZ2KbIBiltUL0GYlIw',
    dateAdded: '2023-08-15',
    duration: '3:45'
  },
  {
    id: '2',
    number: 2,
    title: 'Electric Dreams',
    artist: 'Neon Waves',
    album: 'Neon City Lights',
    albumArt: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCB-hVcrDi_xIrYuqerl23MR89Ym6BQnW6XlyVTVlx2W_6FbzLHmOORrJDKqwBSBBb_c2WsWOnyN_FJBc0v3LwAOzkoEVHsLlWJ9_MBLQBzNBhVG99ecCnq2YVmNoYk1SauF7A7xw-nhx42VXdzXmKfQaUTCTKroplGVHOoAH75FUhpQCyeRg1yWY7m5ska-yD_ebHWa0pbZWyXeXKt9t82dcCAXrBebB2X8YEttj694trtvgWQPQWuE43dBvj-v6q1Ag5Sx5IJbA',
    dateAdded: '2023-08-12',
    duration: '4:20'
  },
  {
    id: '3',
    number: 3,
    title: 'Whispers of the Wind',
    artist: 'Aria',
    album: 'Silent Storms',
    albumArt: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDMP7E6k9OIlXFmWCmYJyYvihD1EPsj4m_9I-utQEvTKeJD5dnEISs4-s978JYoEeTF3dSRbjtNruEyNWgfrlwHnSWY1PXcqJXFdAvEXoK0NSgAVmiyKaiaoDdMClUR0V4wFHq-Z8DQuUtWlfjuTtR_yYFBrLDuIwyEbZxF3iHoMAXXRAOYxv4CMwax6Ecx5uH2KqBOtoi8709gzjxTNJFUvBo8tpmvCnPuOHAyI063UwtyOex-3Jg30tXGVN-4lxXnVTudZVHxg',
    dateAdded: '2023-08-10',
    duration: '3:15'
  },
  {
    id: '4',
    number: 4,
    title: 'Crimson Horizon',
    artist: 'Ignis',
    album: 'Painted Skies',
    albumArt: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4Tsfryc6vo_EsoiQdjFciw5GenfNyWokP3i9jvWjjfkEHsZIQkkmMgyHIBDw5ppIokKqQIKB4GlP74o3PCfggjBJsmCo3VhVgjJcPtj-GPuvp_YorsPZsVPNos-MzO3z_NaY9feATNzQ5veykpwATFxhc0Y1t59onQ-V6pDulForYEkoqKs1VSxOHU5v5bw6QQi-EzkUXj2W4DL6mJj1KSgRVGAe5zneWMsNwhLle2Uw1VLJ4bllgKTvf7Cloh5HvOxma8TUF4A',
    dateAdded: '2023-08-08',
    duration: '5:02'
  },
  {
    id: '5',
    number: 5,
    title: 'Starlight Sonata',
    artist: 'Celeste',
    album: 'Celestial Harmonies',
    albumArt: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVSNxUhgal6kkb22ksUbDrApi8dUMPMoT6xEKvnQ64n_9zAemURayaDV3ysenJEZUhcCX1Tw_QlnNKXqPXYxwCUKAe2l8rYkxtUGeO4H3iS2JQXanwuK-uENpLepyibNIewDK4WFnStfiNEstprTYV9RIPCyxI0S12REmwDknZAwQOfhcSrAElnt3M1IACd1mWSFX4bfZpYevMLpgJ3c1SaqyQLU3dllUubdhWk8DEie2vbsG_k4HFaaj3ld_azSyUBWVZSCatDA',
    dateAdded: '2023-08-05',
    duration: '4:50'
  }
];

export const useFavorites = () => {
  const [songs] = useState<Song[]>(mockFavoriteSongs);

  const totalSongs = songs.length;
  const totalDuration = '6 hr 42 min'; // Mock duration - en una implementación real se calcularía

  const handlePlayAll = () => {
    console.log('Playing all favorites songs');
    // Aquí se implementaría la lógica para reproducir todas las canciones favoritas
  };

  const handleShuffle = () => {
    console.log('Shuffling favorites songs');
    // Aquí se implementaría la lógica para reproducir en modo aleatorio
  };

  const handleRemoveFromFavorites = (songId: string) => {
    console.log(`Removing song ${songId} from favorites`);
    // Aquí se implementaría la lógica para remover una canción de favoritos
  };

  return {
    songs,
    totalSongs,
    totalDuration,
    handlePlayAll,
    handleShuffle,
    handleRemoveFromFavorites
  };
};
