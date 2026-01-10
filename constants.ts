
import { Album, Song, Tribute } from './types';

export const ALBUMS: Album[] = [
  // 1960s - The Folk Era
  { id: 'jb-1960', title: 'Joan Baez', year: '1960', coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop', description: 'Self-titled debut.' },
  { id: 'jb-vol2', title: 'Joan Baez, Vol. 2', year: '1961', coverImage: 'https://images.unsplash.com/photo-1514525253344-a813099ea864?w=400&h=400&fit=crop', description: 'Traditional folk classic.' },
  { id: 'jb-concert', title: 'In Concert', year: '1962', coverImage: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?w=400&h=400&fit=crop', description: 'Historic live recordings.' },
  { id: 'jb-concert-2', title: 'In Concert, Pt. 2', year: '1963', coverImage: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=400&h=400&fit=crop', description: 'Continuation of the live series.' },
  { id: 'jb-5', title: 'Joan Baez/5', year: '1964', coverImage: 'https://images.unsplash.com/photo-1526218626217-dc65a29bb444?w=400&h=400&fit=crop', description: 'Expanding to orchestral folk.' },
  { id: 'farewell-angelina', title: 'Farewell, Angelina', year: '1965', coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', description: 'Influenced by Bob Dylan.' },
  { id: 'noel', title: 'Noël', year: '1966', coverImage: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=400&h=400&fit=crop', description: 'Christmas music archive.' },
  { id: 'joan', title: 'Joan', year: '1967', coverImage: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&h=400&fit=crop', description: 'The peak of her late 60s sound.' },
  { id: 'baptism', title: 'Baptism: A Journey Through Our Time', year: '1968', coverImage: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=400&fit=crop', description: 'Spoken word and song.' },
  { id: 'any-day-now', title: 'Any Day Now', year: '1968', coverImage: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop', description: 'Songs of Bob Dylan.' },
  { id: 'davids-album', title: 'David\'s Album', year: '1969', coverImage: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=400&h=400&fit=crop', description: 'Dedicated to David Harris.' },

  // 1970s - The Transition
  { id: 'one-day-at-a-time', title: 'One Day at a Time', year: '1970', coverImage: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', description: 'Nashville recordings.' },
  { id: 'blessed-are', title: 'Blessed Are...', year: '1971', coverImage: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=400&h=400&fit=crop', description: 'Double album masterpiece.' },
  { id: 'come-from-the-shadows', title: 'Come from the Shadows', year: '1972', coverImage: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&h=400&fit=crop', description: 'The political turn.' },
  { id: 'where-are-you-now', title: 'Where Are You Now, My Son?', year: '1973', coverImage: 'https://images.unsplash.com/photo-1453733190371-0a9bedd82893?w=400&h=400&fit=crop', description: 'Documentary album from Hanoi.' },
  { id: 'gracias-vida', title: 'Gracias a la Vida', year: '1974', coverImage: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&h=400&fit=crop', description: 'Spanish language archive.' },
  { id: 'diamonds-rust', title: 'Diamonds & Rust', year: '1975', coverImage: 'https://images.unsplash.com/photo-1453733190371-0a9bedd82893?w=400&h=400&fit=crop', description: 'Her biggest commercial success.' },
  { id: 'from-every-stage', title: 'From Every Stage', year: '1976', coverImage: 'https://images.unsplash.com/photo-1420161907993-e29b1d856957?w=400&h=400&fit=crop', description: 'Live double album.' },
  { id: 'gulf-winds', title: 'Gulf Winds', year: '1976', coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', description: 'Entirely self-penned.' },
  { id: 'blowin-away', title: 'Blowin\' Away', year: '1977', coverImage: 'https://images.unsplash.com/photo-1514525253344-a813099ea864?w=400&h=400&fit=crop', description: 'Exploring pop sounds.' },
  { id: 'honest-lullaby', title: 'Honest Lullaby', year: '1979', coverImage: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&h=400&fit=crop', description: 'Portrait of an artist.' },

  // 1980s & 90s - The Global Stage
  { id: 'recently', title: 'Recently', year: '1987', coverImage: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', description: 'Comeback recording.' },
  { id: 'diamonds-rust-russia', title: 'Diamonds & Rust in the Bullring', year: '1988', coverImage: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?w=400&h=400&fit=crop', description: 'Live in Bilbao.' },
  { id: 'speaking-of-dreams', title: 'Speaking of Dreams', year: '1989', coverImage: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=400&h=400&fit=crop', description: 'Featuring Paul Simon and Gypsy Kings.' },
  { id: 'play-me-backwards', title: 'Play Me Backwards', year: '1992', coverImage: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=400&fit=crop', description: 'Grammy-nominated folk-rock.' },
  { id: 'ring-them-bells', title: 'Ring Them Bells', year: '1995', coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop', description: 'Live at bottom line with friends.' },
  { id: 'gone-from-danger', title: 'Gone from Danger', year: '1997', coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop', description: 'The 90s renaissance.' },

  // 2000s - The Legacy Period
  { id: 'dark-chords', title: 'Dark Chords on a Big Guitar', year: '2003', coverImage: 'https://images.unsplash.com/photo-1420161907993-e29b1d856957?w=400&h=400&fit=crop', description: 'Experimental indie-folk.' },
  { id: 'bowery-songs', title: 'Bowery Songs', year: '2005', coverImage: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&h=400&fit=crop', description: 'Live recordings from New York.' },
  { id: 'day-after-tomorrow', title: 'Day After Tomorrow', year: '2008', coverImage: 'https://images.unsplash.com/photo-1514525253344-a813099ea864?w=400&h=400&fit=crop', description: 'Produced by Steve Earle.' },
  { id: '75th-birthday', title: '75th Birthday Celebration', year: '2016', coverImage: 'https://images.unsplash.com/photo-1453733190371-0a9bedd82893?w=400&h=400&fit=crop', description: 'The grand gala live archive.' },
  { id: 'whistle-down', title: 'Whistle Down the Wind', year: '2018', coverImage: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=400&fit=crop', description: 'Final studio farewell.' }
];

export const SONGS: Song[] = [
  { id: 's1-1', title: 'Silver Dagger', albumId: 'jb-1960', year: '1960' },
  { id: 's1-3', title: 'House of the Rising Sun', albumId: 'jb-1960', year: '1960' },
  { id: 's-galv-1', title: 'Gracias a la Vida', albumId: 'gracias-vida', year: '1974' },
  { id: 's10-1', title: 'Diamonds & Rust', albumId: 'diamonds-rust', year: '1975' },
  { id: 's12-1', title: 'Whistle Down the Wind', albumId: 'whistle-down', year: '2018' }
];

export const DEEP_CUTS = [
  { title: "China", context: "1987 political anthem." },
  { title: "O Brother!", context: "Message to Dylan." },
  { title: "Sweet Sir Galahad", context: "Joan's most personal writing." },
  { title: "The President Sang Amazing Grace", context: "Modern masterpiece." }
];

export const TRIBUTE: Tribute = {
  id: 'tribute-85',
  title: '永恒与一日：献给琼·贝兹85岁生日',
  author: 'Anonymous Poet',
  date: '2025-01-09',
  content: `是的，我深爱着你
不像钻石与铁锈
在现实中权衡得失
如果过去不够清晰
那是因为未来仍一片迷离
我好想对你说
对整个世界
我多么怀念
怀念那些美好时光
如今，你头上覆满白雪
你的声音
不再如往日般闪亮
那又如何？

是的，我深爱着你
你手中的吉他
你曾经瀑布般的黑发 
你灼灼的目光
你深情的歌唱
仿佛能让灵魂烫伤
你轻柔地走上舞台
像一个古老的喝彩
你手中就那样流淌出月光
如清泉洗涤纠缠的过往
让所有沉重的昨天
在风中抖落
化作轻盈的传说

那时我们多么热情
像你那双宝石蓝的眼睛
装得下整个世界的黎明
是的，我深爱着你
即便铁锈
已经爬上了永恒的门框
即使岁月腐蚀了琴弦
只要你还在歌唱
那一日，就永远自由`
};
