import { useState, useMemo } from 'react';

interface Playlist {
  id: string;
  name: string;
  author: string;
  imageUrl: string;
}

const mockPlaylists: Playlist[] = [
  {
    id: '1',
    name: 'Chill Vibes',
    author: 'Sophia',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-7pJWMLdkHR64kJB_c1XSQP3DNIl0CpC116SfzdZ3QqkP4LPvoCsoo1oNSJDd6OVP8f-90WhX2ByYhKZu0p9_BHXmTsZ_d-rWAelMvTKe0eCT_VS7zU7AyRt7saDlrU5h86iiX6dbuFnRf8mIGJ2D-dfmAlDD61AwKAn-8jikyYHJBlPK4GJN_mkbDzuyJGAMrHFhncN2xL2szhFLDWYooeG0rHgxGHj7khXJ-ZdeLYjubQdfJZHgPILEJUQBMQEyGLuvdv3uVA'
  },
  {
    id: '2',
    name: 'Workout Mix',
    author: 'Sophia',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCukP_lF0GLy5TUfrt8vnEVLg2WrRIeS1Mm1ZJeXpixWeXEOcVIe0gKJspd42ZWYagMPZEw6Yn-KZ8zg7rDNUORaAhMzAm_3dA_qis4ac4RPPuo68Udkebhix3eHFyDcAlaz6TlxcFTibDgs9um-l9FO7fJ-GzlIjrf6AZQjukIxbqZyI7habkjr8bkOtBu8BAu_u8rC8w0dcYjW1M1SSSZFVP8tdtfff6WA1faS6MEJsEHgafI5dJtYGReO1UnpwjIHxFIc81hSg'
  },
  {
    id: '3',
    name: 'Road Trip Tunes',
    author: 'Sophia',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbunYI4PDu1yxLHQoxmuIMFeZai1_gYl2MNmZfFgsuWwJqvW6ohMubZQG7WhZWgC7VzsLaH3UeJ4ys-1i_-Bn_U-ZZixUd1pBPZk4eXJaI40xt2Fv5YMSWkMF6qdhWmVxwP3HO5txsNjPo2lgXmAPGOTk8BsUbCsC245nzbqB1rqohVQdesoJ8XvmE8vF_i2LyQLsuC3kEaw14-j2TkzRu9Vw7yJ6MUI5san5-VM6huWOA5HnWqLWE3n-c63RBRpfMVv4-wL6alw'
  },
  {
    id: '4',
    name: 'Indie Gems',
    author: 'Sophia',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRVYUt9kucP5pzpskVi3oKqiNtLeg10g_pToj9lkDoR0vflZScGUiIgH23hLGJ1MNcfDLs-6kT3qHYBf6_0LNIU-L84Mez3XB0HcJqL1NaijJ4GSQdSHqly8i55pku6LFgiKjYCKtkw3lDw6yfDh5uKyFtT03QE4mXnmK6r2H4PBlXh2TZep24rJ18EAqbbhoiMR59G1ZEEMAHyp2mrKJ6a5UAzXdmn4re7mI4GOU4TFgnolue_-UjrY5k4-iaJP_zxMRzXxcywg'
  },
  {
    id: '5',
    name: 'Late Night Grooves',
    author: 'Sophia',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8x0H6p7y4Vqiy4F_hh_qjn_NC0dnBVXVWqnvdoxqbPkMPgz9WQ-StMb3bvKSbLqTB7VUKpaT-rCAQ6h4W-X7ASp0C6IeZIw6kbSoIv3mdohzEJeAsqSYx7PJ1fMtY03roN7IJZmNjfZBsDbMXBsU7r0ArlkOPa2qGPZrOXLwdQhoXx0xtbW8jK1_1Hstmszz8evgJZH6S-2C8iJwL8_X7-cnVoW5jIHwPEJDXo3XDy1q7ej1_z7FgiejPSqsT62-dzijPWRkjlA'
  },
  {
    id: '6',
    name: 'Acoustic Sessions',
    author: 'Sophia',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBBQcJWrCBQVzAb-ncUy1xVWvNOEJe6G_fieCOV0dhidLxZEibXTHVoD9zT2EME-0_8XfFhCibQQVuquTH1ggYh-JAuVtH7Wz7XMpvoU107sCoQ4lklXxR8C1iEMfBIe0Qzhxslo5uvGfzy2huMzboaOvf2qlDnFBEwy0nMkUsrfrQiYE6xsVPZvBR0iuNgKnkv5kDRPfBLaNRP8JJ4Aw81IE3Bvx0ALFf9SBnIAck94O9WQM4jHaTmDnMrHfFDoe44t_ovQG1jdQ'
  }
];

export const useLibrary = () => {
  const [activeTab, setActiveTab] = useState('playlists');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPlaylists = useMemo(() => {
    return mockPlaylists.filter(playlist =>
      playlist.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const tabs = [
    { id: 'playlists', label: 'Playlists' },
    { id: 'favorites', label: 'Favorites' }
  ];

  const handlePlayPlaylist = (playlistId: string) => {
    console.log(`Playing playlist: ${playlistId}`);
    // Aquí se implementaría la lógica para reproducir la playlist
  };

  const handleOpenPlaylist = (playlistId: string) => {
    console.log(`Opening playlist: ${playlistId}`);
    // Aquí se implementaría la navegación a la página de la playlist
  };

  return {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    filteredPlaylists,
    tabs,
    handlePlayPlaylist,
    handleOpenPlaylist
  };
};
