
import { Album, Song } from './types';

export const ALBUMS: Album[] = [
  {
    id: 'jb-1960',
    title: 'Joan Baez',
    year: '1960',
    coverImage: 'https://images.unsplash.com/photo-1514525253361-b83f859b73c0?auto=format&fit=crop&q=80&w=400',
    description: 'The debut that shook the folk world.'
  },
  {
    id: 'jb-vol2',
    title: 'Joan Baez, Vol. 2',
    year: '1961',
    coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=400',
    description: 'Bluegrass and traditional ballads.'
  },
  {
    id: 'jb-concert',
    title: 'In Concert',
    year: '1962',
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400',
    description: 'Captured live during her early peak.'
  },
  { id: 'jb-5', title: 'Joan Baez/5', year: '1964', coverImage: 'https://picsum.photos/seed/jb64/400/400', description: '' },
  { id: 'farewell-angelina', title: 'Farewell, Angelina', year: '1965', coverImage: 'https://picsum.photos/seed/fa65/400/400', description: '' },
  { id: 'diamonds-rust', title: 'Diamonds & Rust', year: '1975', coverImage: 'https://picsum.photos/seed/dr75/400/400', description: '' },
  { id: 'whistle-down', title: 'Whistle Down the Wind', year: '2018', coverImage: 'https://picsum.photos/seed/wd2018/400/400', description: '' }
];

export const SONGS: Song[] = [
  // Joan Baez (1960)
  { id: 's1-1', title: 'Silver Dagger', albumId: 'jb-1960', year: '1960' },
  { id: 's1-2', title: 'East Virginia', albumId: 'jb-1960', year: '1960' },
  { id: 's1-4', title: 'House of the Rising Sun', albumId: 'jb-1960', year: '1960' },
  { id: 's1-5', title: 'All My Trials', albumId: 'jb-1960', year: '1960' },
  { id: 's1-10', title: 'Donna Donna', albumId: 'jb-1960', year: '1960' },
  { id: 's1-11', title: 'John Riley', albumId: 'jb-1960', year: '1960' },
  { id: 's1-12', title: 'Rake and Rambling Boy', albumId: 'jb-1960', year: '1960' },

  // Joan Baez, Vol. 2 (1961)
  { id: 's2-1', title: 'Lily of the West', albumId: 'jb-vol2', year: '1961' },
  { id: 's2-4', title: 'Barbara Allen', albumId: 'jb-vol2', year: '1961' },
  { id: 's2-10', title: 'Pal of Mine', albumId: 'jb-vol2', year: '1961' },
  { id: 's2-11', title: 'Banks of the Ohio', albumId: 'jb-vol2', year: '1961' },
  { id: 's2-12', title: 'The Cherry Tree Carol', albumId: 'jb-vol2', year: '1961' },

  // In Concert (1962) - 重点补全
  { id: 's3-1', title: 'Babe I\'m Gonna Leave You', albumId: 'jb-concert', year: '1962' },
  { id: 's3-2', title: 'Geordie', albumId: 'jb-concert', year: '1962' }, // 补齐 Geordie
  { id: 's3-3', title: 'Copper Kettle', albumId: 'jb-concert', year: '1962' },
  { id: 's3-4', title: 'Kumbaya', albumId: 'jb-concert', year: '1962' },
  { id: 's3-5', title: 'What Have They Done to the Rain', albumId: 'jb-concert', year: '1962' },
  { id: 's3-6', title: 'Matty Groves', albumId: 'jb-concert', year: '1962' },
  { id: 's3-7', title: 'Battle Hymn of the Republic', albumId: 'jb-concert', year: '1962' },

  // Joan Baez/5 (1964)
  { id: 's4-1', title: 'There But for Fortune', albumId: 'jb-5', year: '1964' },
  { id: 's4-2', title: 'Stewball', albumId: 'jb-5', year: '1964' },
  { id: 's4-3', title: 'It Ain\'t Me Babe', albumId: 'jb-5', year: '1964' },
  { id: 's4-4', title: 'We Shall Overcome', albumId: 'jb-5', year: '1964' },

  // Farewell, Angelina (1965)
  { id: 's5-1', title: 'Farewell Angelina', albumId: 'farewell-angelina', year: '1965' },
  { id: 's5-2', title: 'Daddy, You Been on My Mind', albumId: 'farewell-angelina', year: '1965' },
  { id: 's5-3', title: 'A Hard Rain\'s A-Gonna Fall', albumId: 'farewell-angelina', year: '1965' },

  // Diamonds & Rust (1975)
  { id: 's10-1', title: 'Diamonds & Rust', albumId: 'diamonds-rust', year: '1975' },
  { id: 's10-2', title: 'Fountain of Sorrow', albumId: 'diamonds-rust', year: '1975' },
  { id: 's10-3', title: 'Simple Twist of Fate', albumId: 'diamonds-rust', year: '1975' },
  { id: 's10-4', title: 'Blue Sky', albumId: 'diamonds-rust', year: '1975' }
];
