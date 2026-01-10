
export interface Song {
  id: string;
  title: string;
  albumId: string;
  year?: string;
}

export interface Album {
  id: string;
  title: string;
  year: string;
  coverImage: string;
  description: string;
}

export interface SourceLink {
  uri: string;
  title: string;
}

export interface LyricResult {
  lyrics: string;
  translatedLyrics: string;
  meaning: string;
  translatedMeaning: string;
  historicalContext: string;
  translatedHistoricalContext: string;
  sources: SourceLink[];
}

export interface Tribute {
  id: string;
  title: string;
  author: string;
  content: string;
  date: string;
}

export interface AppState {
  selectedAlbumId: string | null;
  selectedSong: Song | null;
  searchQuery: string;
  isLoading: boolean;
  lyricData: LyricResult | null;
}
