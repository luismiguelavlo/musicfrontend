import { useState, useEffect, useMemo } from 'react';
import { FilterType } from '../components/FilterButtons';

interface SearchResult {
  id: string;
  type: 'artist' | 'song';
  title: string;
  subtitle: string;
  imageUrl: string;
  duration?: string;
}

// Mock data for search results
const mockSearchResults: SearchResult[] = [
  {
    id: '1',
    type: 'artist',
    title: 'Olivia Carter',
    subtitle: 'Artist',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzvOjnAmSkvRr1pLjLGeX1b6TrvvgLesS9Mhp1Xwf_m5zUfwQLCwltn2M7DlpskVsJ_Narfx5yJ209W9t5LUY7lmPQPq_Riu5Xp4fi2-pBY3hWSxbrORVoEKsy5Y_coUC-K8eAU4-GZ5OE4QVr44RVAB5Qbeto527fLzXhK_G2AxsxFnx0PrEb80wyd1OASLnEboeIWupJs33dZniO9UyJVoNo-OCEC8CWkZBvOLwUj7pVLrTXFg-VOnjSh_yOzeFP_LMA0sedJg'
  },
  {
    id: '2',
    type: 'song',
    title: 'Midnight Serenade',
    subtitle: 'Olivia Carter',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNDxiuUAlzE28wwMmxfFwXPuGGFOggKpMugkrHMF0daR0saRJ1HTE6wxbso0g9PcV6IIoaUcYIHmW2NGS3ok9lHGhaNHkFo5NiNn-3z9SAmXc1p71zsPbJ4XxgsT6WnzHu7iTH-Q8uGIiry-nlIhUQJ4E2y3xHsMIo7xv3b1x26lF76Wz8tkm7pCjFRMZnZDM6-EMxEDIKyvrBHfL36z4NuvYS1DGMgmgOzBalwzHPoIshx8eNdRHbrE2SrA6dRRBVGToKb4qt1g',
    duration: '3:45'
  },
  {
    id: '3',
    type: 'song',
    title: 'City Lights',
    subtitle: 'Olivia Carter',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGG5WwjQ9NyDMND1NNxseiJXn7RYMqZU9Tq50ET0DERxxpkb7dQfjyoBif2BL4rZUEC-f_WgQ2H9jH11AnmZ8TfBmudKeYaeSK2az9V7lz0X6fTvnpIXILzT6KszWWFWMs-r1SUMlTFhZ8Aa0t43zvJtiLcpswMxfRckZFEXW_tq6r-pUzZOvq5Lqc8vxxbUKQK-9IgQRp494Q-tJsPrjQlRax1Ai49rqACB-Vf3ViuDpzoRx1ojYKJe0aoEEPQaYRqPP4l-5FBg',
    duration: '4:12'
  },
  {
    id: '4',
    type: 'song',
    title: 'Rainy Days',
    subtitle: 'Olivia Carter',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCe8ADJ0VM5RxUsWXpN2PmXhVt5lU1zpQuBIdR4IEQ_hF5xPixPyfu598GtnNehLT6Kq3MrgNs8cn4yuXlOpk-2NuYGyMz-4q_o2d-ixp9z4AL2tDEKoBjBizgGqqLQmQI8aP5T6a_VWcE3tLGgki3Yu1Fj5RHKPCfp7K1N2ceyf8nPr_TzDP_B6I2YNYLM2kwTpM8feb0EhPcR11MXTmzDcQQHWI7-pf2ePLFflaNVDXj22IH3I3UICmuU4p4gc9U27eJ2L2fPVA',
    duration: '3:28'
  },
  {
    id: '5',
    type: 'song',
    title: 'Lost in Dreams',
    subtitle: 'Olivia Carter',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdqu4UBUO0d5F1EDa834wWp6Wf3IjdyQOdCA_b0Eh6QV8xu1rTnhgZqsRJaFTxuRHO-zqNd2KyyfIvGhZFbFgVh2efFP-7pE2iqhJVHIgA-PTFVCdzqWapgD8Zrgd2OBldYkJcqDNUIKlHzbhBx9CBD0nYm4Pf6UAq7tOew5Tsr29f5VT15RDsQjQ5zFJeFf4Iynw_2j6GRuJHg181C3e0RBybqmE03t2fZ_ImDi9JHrnGxczeZv7hy5lMjoKD03sQKB9CvBjdsA',
    duration: '3:55'
  }
];

export const useSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [isLoading, setIsLoading] = useState(false);

  // Simulate search delay
  useEffect(() => {
    if (searchQuery.trim()) {
      setIsLoading(true);
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setIsLoading(false);
    }
  }, [searchQuery]);

  // Filter results based on search query and active filter
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) {
      return [];
    }

    let filteredResults = mockSearchResults.filter(result =>
      result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      result.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Apply filter
    if (activeFilter !== 'all') {
      filteredResults = filteredResults.filter(result => {
        switch (activeFilter) {
          case 'artists':
            return result.type === 'artist';
          case 'songs':
            return result.type === 'song';
          case 'genres':
            return result.subtitle.toLowerCase().includes('genre');
          default:
            return true;
        }
      });
    }

    return filteredResults;
  }, [searchQuery, activeFilter]);

  return {
    searchQuery,
    setSearchQuery,
    activeFilter,
    setActiveFilter,
    searchResults,
    isLoading
  };
};
