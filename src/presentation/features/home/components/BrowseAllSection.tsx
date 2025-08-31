import React from 'react';
import { GenreCard } from '../../../shared/components/Cards/GenreCard';
import styles from './HomeSections.module.css';

interface GenreData {
  id: string;
  name: string;
  imageUrl: string;
}

const genres: GenreData[] = [
  {
    id: 'pop',
    name: 'Pop',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnAtJOytSZ-9GCHtivgN_Quq4QGHOLVi4vNsv9a4SK5L65zn4XZgXPQW5rtdOI03wdbkGcPNNU1ct6xSqjq285Ysh26JBbXrvOQk5CCkG2PGZH2JWGb0EwC8m-EsLTuc8kycQ9ufD5SfIp0pmowVqn-L1xDtym4BmR4a4F0HSjdwmlx58hjDy0xQdwoOq3Uh8RiUcVoTJXxAiwkBbZlNwLd6GMiU65CBceaOpzy567628pvoCWs7iwSRE0j_mbBjgbJ7yMMLBOnw'
  },
  {
    id: 'hip-hop',
    name: 'Hip Hop',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtW7QVBwzabiPrenRtMNXVbocV638tuJJHDIjMhnfqWJJ1U-wOdI7LjC0FMyoOOUFkkkYjyvNGUOR9PiPn3PiIvvk0wWXLFNUFZ2Vo2hyCI5nVV3cQzhi_qB35TSPY0eFowiPfxsA6H9JIEiWxzFYEuBVh5ULiwkkVaLTX7VGFOKTsVTEgZeTrGp52YRzboYHa-pyI4r_96DNtIrBMqdhdJIPrFRG9pN8jM0Xot_rmX29g_7PmEAJTHLuJjrjSfT-fSnPI20Ll7w'
  },
  {
    id: 'rock',
    name: 'Rock',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXTExMFFsxywN4HcW5XJ_3mG3zhtabtqHOkWYpmczSbQjmTMtAClcItzwLb5vn7XZFSKWvabvqS_xI8kZlsWHmGqWRgY98sLacVHc3-whXKgpFvTfwr-EITq5z_3sFaN8luSRqT4QT9aHCXl3NBbXncXa74b8w-_27aVrJ38gQnZOWkwxXCx-F_IFiFH4NoZ57BYZf9OXUAC0jLtD1TAFkKkWDv85l7vy1dNn4dEGPEYunW-PArQMVJXXVtrZaKL3_fHB1t5Q45g'
  },
  {
    id: 'indie',
    name: 'Indie',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFw5ClrE8w2-rpDwlHvwZOgpyaBcuRc_1sH359TqxErt4dHqDUXstfdhgB7E9zUCxd5WwkOl-8nf8iy04ZH2FTw0cBqnjVz1dXaQHhu1ZcZxMUvUBQdF60u8vpowfGx1YA3p8-OIMHQnMc9NOrKctPS9k13iFwV6qMYmVGS0J5R4CadTL3-5b__zZPuZrg-98ID9eDGluPIWAGYcTA6n79qT85SfKlnAXcudfB7mQUT0aPPragak7HzI6Eq8lrz8TDJ-ilwZ2cQw'
  },
  {
    id: 'electronic',
    name: 'Electronic',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCi4Jhp8RP0RfUeLogSj5XWO3TJwM0GByFCr8JX7rvCKHVRoPyUqgn6861jB8Y1ki3eXDK_3KFygLhnOAg0x-po_nAXwgXTmiJXthbuqNfaC-zKDWUWdyRpp3KOWG6WfBE5EF8goXEsk5pQN-w_xhHMG6GWeo9LHR_cab9PVT6P-Ddq5jh3ChZ8414i6rzfpG7nbc5eqH657n5gfWCS6hIvQ4szBBO1DBitskDcfoPYvYdl6E6Gqb9PTxKOoJCKLRiWU-5ERJHhDw'
  },
  {
    id: 'country',
    name: 'Country',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAY63JPMRLC6vWRdcm_H9Bz5Awr-dnMMp8wwcrzyvnP2U8phZ-m66nLihk9h1vT-_ofm8Pc0BXw46Zsn3kFXsVBMaPPkk5KFtyszES_Qx30ygpE9lcDfM81uyd5pqY_NEyl7SB4o5Bzz1FfjEbyicglM5mdmAnIpnV3sWNBBAv5gT3swDtIrL13FSe4btG211t7YfdMOX-hVEEUjrQFya5s7mj7dvIVJPKLufUeEnUL5iZAKAw4sWwBB6qDqIbhKdhRuajZsIKZbQ'
  },
  {
    id: 'classical',
    name: 'Classical',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7kk5BDAwyzKKvuxToc5wynnk3d7s7U5gKNRM7d0ku8xR1b4zIy9VnuiHaaf4bGtinbUiQL54JjJA24JypZwhoVgfG8Kk1AO3vb0XN85F8KIQVJ4FxEj5999mLblL2RNFHowitxHepxfiIwysXNCZ9kHeS1Q1uBSDaNW0YPZO2A4lzHvhIzZWUH7FljsfYO0AvLZ53eTvJbMTA3hW9gYBQlFBR7ZJ-mptrwlo1AkNfFD2RwqnCm7EmlkF8nZ_DZmK3H3cYsy77ug'
  },
  {
    id: 'jazz',
    name: 'Jazz',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7pzBIlOk0VoeQWT992XAhcFoyuufiA8WnRktAg00A1aKZhH-bD2YrhI6UtkLsdSetw5r0EgZyV5nSIfzAoLWO0Q3nSZTWmxkMBr6vax5QzGPu5V94oC3sMWA8C8N6sn9MNKLlQyEWI8lAJQ24gSQq36OaKyOhiJQJxDOcF9zIsvbcol2kZb6naGYCo5Z9mcUfffrtnml4_7fAOalyK1D4XRJzd4gZK0elsdxF9K0p2zi2G1YJ3Eb7BTRvgCW0Pz3xWougNiNeDQ'
  }
];

export const BrowseAllSection: React.FC = () => {
  const handleGenreClick = (genreId: string) => {
    console.log('Genre clicked:', genreId);
  };

  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitleMedium}>Browse all</h2>
      <div className={styles.gridGenres}>
        {genres.map((genre) => (
          <GenreCard
            key={genre.id}
            id={genre.id}
            name={genre.name}
            imageUrl={genre.imageUrl}
            onClick={() => handleGenreClick(genre.id)}
          />
        ))}
      </div>
    </section>
  );
};
