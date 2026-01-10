
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Search, Music, Disc, ChevronRight, Loader2, BookOpen, History, Languages, ExternalLink, ShieldCheck, Database, AlertCircle, Sparkles, Globe } from 'lucide-react';
import { ALBUMS, SONGS } from './constants';
import { Album, Song, LyricResult } from './types';
import { fetchLyricsAndInsights, searchJoanBaezDatabase } from './services/geminiService';

type LanguageMode = 'en' | 'zh' | 'dual';

const SongItem: React.FC<{ 
  song: Song; 
  onClick: () => void;
  isActive: boolean;
  isCloud?: boolean;
}> = ({ song, onClick, isActive, isCloud }) => {
    const album = ALBUMS.find(a => a.id === song.albumId);
    return (
        <button 
            onClick={onClick}
            className={`group flex items-center justify-between w-full p-4 border-b border-stone-100 transition-all ${isActive ? 'bg-amber-50/50' : 'hover:bg-white'}`}
        >
            <div className="flex items-center gap-4">
            <div className={`w-8 h-8 flex items-center justify-center rounded-lg ${isActive ? 'bg-amber-800 text-white' : 'bg-stone-100 text-stone-400 group-hover:bg-stone-200'}`}>
                {isCloud ? <Globe className="w-4 h-4" /> : <span className="text-[10px] font-bold">{(song.year || "00").slice(-2)}</span>}
            </div>
            <div className="text-left">
                <h3 className={`font-semibold text-sm leading-tight flex items-center gap-2 ${isActive ? 'text-amber-900' : 'text-stone-800'}`}>
                  {song.title || "Untitled"}
                  {isCloud && <Sparkles className="w-3 h-3 text-amber-500" />}
                </h3>
                <p className="text-[10px] text-stone-400 font-medium uppercase tracking-tighter mt-1">
                {album?.title || "Archive Collection"}
                </p>
            </div>
            </div>
            <ChevronRight className={`w-4 h-4 text-stone-300 transition-transform ${isActive ? 'translate-x-1 text-amber-500' : 'group-hover:translate-x-1'}`} />
        </button>
    );
};

const Sidebar: React.FC<{ 
  onSelectAlbum: (id: string | null) => void; 
  selectedAlbumId: string | null;
}> = ({ onSelectAlbum, selectedAlbumId }) => {
  const groupedAlbums = useMemo(() => {
    const groups: { [key: string]: Album[] } = {};
    ALBUMS.forEach(album => {
      const decade = (album.year || "1960").substring(0, 3) + '0s';
      if (!groups[decade]) groups[decade] = [];
      groups[decade].push(album);
    });
    return groups;
  }, []);

  return (
    <aside className="w-80 border-r border-stone-200 h-screen overflow-y-auto bg-stone-50 hidden md:block flex-shrink-0 z-20">
      <div className="p-8 sticky top-0 bg-stone-50/95 backdrop-blur z-20 border-b border-stone-200">
        <h1 className="text-2xl font-bold serif-font text-stone-800 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-amber-800" />
          JB Archive
        </h1>
        <p className="text-[10px] text-stone-500 mt-2 uppercase tracking-[0.2em] font-black italic">Diamonds & Rust</p>
      </div>
      
      <nav className="p-4">
        <div className="mb-6">
          <button 
            onClick={() => onSelectAlbum(null)}
            className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all ${!selectedAlbumId ? 'bg-amber-100 text-amber-900 shadow-sm border border-amber-200' : 'hover:bg-stone-200/50 text-stone-600'}`}
          >
            <Music className="w-5 h-5" />
            <span className="font-semibold text-sm">Main Catalog</span>
          </button>
        </div>
        <div className="space-y-8">
          {(Object.entries(groupedAlbums) as [string, Album[]][]).sort().map(([decade, albums]) => (
            <div key={decade}>
              <div className="flex items-center gap-2 mb-3 px-2">
                <span className="text-[10px] font-black text-stone-400 uppercase tracking-tighter">{decade}</span>
                <div className="h-px bg-stone-200 flex-1 ml-2"></div>
              </div>
              <div className="space-y-1">
                {albums.map(album => (
                  <button
                    key={album.id}
                    onClick={() => onSelectAlbum(album.id)}
                    className={`group flex flex-col items-start w-full p-3 rounded-xl transition-all ${selectedAlbumId === album.id ? 'bg-white text-stone-900 shadow-md ring-1 ring-amber-100' : 'hover:bg-white/60 text-stone-600'}`}
                  >
                    <div className="flex justify-between w-full items-baseline">
                      <span className="font-bold text-sm text-left line-clamp-1">{album.title}</span>
                      <span className="text-[10px] font-mono text-stone-400">{album.year}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </aside>
  );
};

const LyricsPanel: React.FC<{ 
  song: Song; 
  lyricData: LyricResult | null;
  isLoading: boolean;
  error: string | null;
}> = ({ song, lyricData, isLoading, error }) => {
  const [langMode, setLangMode] = useState<LanguageMode>('dual');

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-12 bg-white/40">
        <Loader2 className="w-10 h-10 animate-spin mb-6 text-amber-700/60" />
        <p className="serif-font italic text-lg text-stone-500">Retrieving Manuscript...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-12 text-center max-w-xl mx-auto overflow-y-auto">
        <AlertCircle className="w-16 h-16 text-red-500 mb-6" />
        <h3 className="text-2xl font-bold text-stone-800 mb-4">Archive Error</h3>
        <div className="bg-red-50 border border-red-100 rounded-2xl p-6 mb-6 text-left w-full font-mono text-xs text-red-700 break-all whitespace-pre-wrap">
          {error}
        </div>
        <p className="text-stone-500 text-[10px] italic">Common fixes: Check API Key in Vercel, Ensure no VPN is blocking Google Services.</p>
      </div>
    );
  }

  if (!lyricData) return null;

  return (
    <div className="h-full overflow-y-auto p-6 md:p-12 animate-in fade-in duration-1000">
      <div className="max-w-6xl mx-auto pb-24">
        <header className="mb-12 border-b-2 border-stone-200 pb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                 <span className="bg-green-100 text-green-700 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Grounded Search
                 </span>
                 <p className="text-amber-800 font-black text-xs uppercase tracking-[0.3em]">Recording: {song.year}</p>
              </div>
              <h2 className="text-5xl md:text-7xl font-bold serif-font text-stone-900 leading-tight">{song.title}</h2>
            </div>
            <div className="flex bg-stone-100 p-1 rounded-xl border border-stone-200">
                <button onClick={() => setLangMode('en')} className={`px-3 py-1 text-xs font-bold rounded-lg ${langMode === 'en' ? 'bg-white shadow-sm' : 'text-stone-400'}`}>EN</button>
                <button onClick={() => setLangMode('dual')} className={`px-3 py-1 text-xs font-bold rounded-lg ${langMode === 'dual' ? 'bg-white shadow-sm' : 'text-stone-400'}`}>DUAL</button>
                <button onClick={() => setLangMode('zh')} className={`px-3 py-1 text-xs font-bold rounded-lg ${langMode === 'zh' ? 'bg-white shadow-sm' : 'text-stone-400'}`}>中文</button>
            </div>
          </div>
        </header>

        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-stone-100">
              <div className={`grid gap-12 ${langMode === 'dual' ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
                {(langMode === 'en' || langMode === 'dual') && <div className="serif-font text-xl leading-relaxed whitespace-pre-wrap text-stone-800">{lyricData.lyrics}</div>}
                {(langMode === 'zh' || langMode === 'dual') && <div className="text-lg leading-relaxed whitespace-pre-wrap font-sans text-stone-600">{lyricData.translatedLyrics}</div>}
              </div>
            </div>
            {lyricData.sources && lyricData.sources.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2">
                <p className="w-full text-[10px] font-black text-stone-400 mb-2 uppercase">Sources Found:</p>
                {lyricData.sources.map((s, i) => (
                  <a key={i} href={s.uri} target="_blank" rel="noopener noreferrer" className="text-[10px] bg-stone-100 hover:bg-stone-200 px-3 py-1 rounded-full flex items-center gap-1 transition-colors">
                    <ExternalLink className="w-3 h-3" /> {s.title}
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className="lg:col-span-4 space-y-10">
            <section className="bg-amber-50/50 p-8 rounded-3xl border border-amber-100">
              <h3 className="text-xs uppercase tracking-widest font-black text-amber-800 mb-4 flex items-center gap-2"><BookOpen className="w-4 h-4" /> Meaning</h3>
              <p className="text-stone-700 text-sm leading-relaxed">{langMode === 'en' ? lyricData.meaning : lyricData.translatedMeaning}</p>
            </section>
            <section className="bg-stone-100/50 p-8 rounded-3xl border border-stone-200">
              <h3 className="text-xs uppercase tracking-widest font-black text-stone-600 mb-4 flex items-center gap-2"><History className="w-4 h-4" /> Historical Context</h3>
              <p className="text-stone-600 text-sm leading-relaxed">{langMode === 'en' ? lyricData.historicalContext : lyricData.translatedHistoricalContext}</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lyricData, setLyricData] = useState<LyricResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<Song[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const localFiltered = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return SONGS.filter(s => 
      s.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const displayedSongs = useMemo(() => {
    if (searchResults.length > 0) return searchResults;
    if (searchQuery.trim()) return localFiltered;
    return selectedAlbumId ? SONGS.filter(s => s.albumId === selectedAlbumId) : SONGS;
  }, [searchQuery, searchResults, selectedAlbumId, localFiltered]);

  const handleSearchTrigger = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setSearchResults([]);
    setError(null);
    try {
      const results = await searchJoanBaezDatabase(searchQuery);
      setSearchResults(results.map((r, i) => ({
        id: `cloud-${i}-${Date.now()}`,
        title: r.title,
        albumId: 'cloud-archive',
        year: r.year,
        isCloud: true
      } as any)));
    } catch (err: any) {
      setError(err.message || "Deep search failed.");
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearchTrigger();
  };

  useEffect(() => {
    if (!searchQuery.trim()) setSearchResults([]);
  }, [searchQuery]);

  const handleSelectSong = useCallback(async (song: Song) => {
    setSelectedSong(song);
    setIsLoading(true);
    setLyricData(null);
    setError(null);
    try {
      const album = ALBUMS.find(a => a.id === song.albumId);
      const data = await fetchLyricsAndInsights(song.title, album?.title);
      setLyricData(data);
    } catch (err: any) {
      setError(err.message || "Failed to load lyrics archive.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="flex h-screen bg-[#fdfbf7] text-stone-900 overflow-hidden font-sans">
      <Sidebar onSelectAlbum={id => { setSelectedAlbumId(id); setSelectedSong(null); setSearchQuery(''); setSearchResults([]); }} selectedAlbumId={selectedAlbumId} />
      <main className="flex-1 flex flex-col h-full bg-white/20">
        <header className="h-20 border-b border-stone-200 px-8 flex items-center justify-between bg-white/80 backdrop-blur-md z-30">
          <form onSubmit={handleSearchSubmit} className="relative w-full max-w-2xl group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 group-focus-within:text-amber-800 transition-colors" />
            <input 
              type="text" 
              placeholder="Search Geordie, Matty Groves, Diamonds & Rust..."
              className="w-full bg-stone-100/50 rounded-2xl py-3.5 pl-12 pr-32 text-sm focus:ring-2 focus:ring-amber-800 focus:bg-white outline-none transition-all shadow-inner"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery.trim() && (
              <button 
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-amber-800 text-white text-[10px] px-4 py-2 rounded-xl font-black uppercase hover:bg-amber-900 transition-transform active:scale-95 shadow-lg shadow-amber-800/20"
              >
                Deep Search
              </button>
            )}
          </form>
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex flex-col items-end">
                <span className="text-[10px] font-black text-amber-800">API STATUS</span>
                <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[9px] font-bold text-stone-400">READY</span>
                </div>
            </div>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          <div className={`w-full md:w-96 border-r border-stone-200 overflow-y-auto bg-stone-50/30 ${selectedSong ? 'hidden lg:block' : 'block'}`}>
            <div className="p-4 bg-stone-100/50 sticky top-0 z-10 border-b flex justify-between items-center backdrop-blur">
              <span className="text-[10px] font-black uppercase text-stone-500 tracking-widest">
                {searchResults.length > 0 ? 'Archive Hits' : 'Catalog'}
              </span>
              <span className="text-[10px] font-black text-amber-800 bg-amber-100 px-2 rounded-full border border-amber-200">{displayedSongs.length} Records</span>
            </div>
            
            {isSearching ? (
              <div className="p-16 flex flex-col items-center gap-4 text-center">
                <Loader2 className="w-10 h-10 animate-spin text-amber-800/30" />
                <p className="text-xs text-stone-400 font-medium italic">Consulting the deep archives...</p>
              </div>
            ) : (
              <div className="divide-y divide-stone-100">
                {displayedSongs.length === 0 && searchQuery.trim() && (
                  <div className="p-12 text-center bg-white/50 m-4 rounded-3xl border-2 border-dashed border-stone-200">
                    <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Disc className="w-8 h-8 text-stone-300" />
                    </div>
                    <p className="text-sm font-bold text-stone-800 mb-1">Local Archive Empty</p>
                    <p className="text-xs text-stone-400 mb-6 px-4">The song "{searchQuery}" might be in our cloud library.</p>
                    <button 
                      onClick={handleSearchTrigger}
                      className="inline-flex items-center gap-2 text-[10px] bg-amber-800 text-white px-6 py-3 rounded-2xl font-black uppercase shadow-xl shadow-amber-800/20 hover:bg-amber-900 transition-all"
                    >
                      <Sparkles className="w-3 h-3" />
                      Consult AI Archive
                    </button>
                  </div>
                )}
                {displayedSongs.map(song => (
                  <SongItem 
                    key={song.id} 
                    song={song} 
                    isActive={selectedSong?.id === song.id} 
                    onClick={() => handleSelectSong(song)} 
                    isCloud={(song as any).isCloud}
                  />
                ))}
              </div>
            )}
          </div>
          <div className="flex-1 overflow-hidden relative">
            {!selectedSong ? (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent">
                <div className="w-40 h-40 mb-12 relative">
                  <div className="absolute inset-0 bg-amber-100/50 rounded-full blur-3xl animate-pulse" />
                  <Disc className="w-full h-full text-stone-200 animate-[spin_20s_linear_infinite] relative z-10" />
                  <div className="absolute inset-0 flex items-center justify-center z-20">
                    <Music className="w-10 h-10 text-amber-800/20" />
                  </div>
                </div>
                <h2 className="text-5xl serif-font font-bold text-stone-800 mb-6 italic tracking-tight">“Farewell, Angelina”</h2>
                <p className="text-stone-400 text-[10px] uppercase tracking-[0.5em] font-black max-w-sm mx-auto leading-relaxed border-t border-stone-100 pt-6">
                  Curating the voice of a generation
                </p>
              </div>
            ) : (
              <LyricsPanel song={selectedSong} lyricData={lyricData} isLoading={isLoading} error={error} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
