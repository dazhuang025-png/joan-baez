
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Search, Music, Disc, ChevronRight, Loader2, BookOpen, History, Languages, ExternalLink, ShieldCheck, Database, AlertCircle, Sparkles, Globe, Compass, ArrowRight, Layers, Library, Copy, Check, RefreshCw, PenTool, Gem } from 'lucide-react';
import { ALBUMS, SONGS, DEEP_CUTS, TRIBUTE } from './constants';
import { Album, Song, LyricResult, Tribute } from './types';
import { fetchLyricsAndInsights, searchJoanBaezDatabase, fetchAlbumTracks } from './services/geminiService';
import { GoogleGenAI } from "@google/genai";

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
            className={`group flex items-center justify-between w-full p-3 border-b border-stone-100 transition-all ${isActive ? 'bg-amber-50' : 'hover:bg-white'}`}
        >
            <div className="flex items-center gap-3 overflow-hidden">
                <div className={`flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-md text-[9px] font-bold transition-all ${isActive ? 'bg-amber-800 text-white' : 'bg-stone-100 text-stone-400 group-hover:bg-stone-200'}`}>
                    {isCloud ? <Globe className="w-3 h-3" /> : (song.year || "00").slice(-2)}
                </div>
                <div className="text-left truncate">
                    <h3 className={`font-bold text-xs truncate ${isActive ? 'text-amber-900' : 'text-stone-800'}`}>
                        {song.title}
                    </h3>
                    <p className="text-[9px] text-stone-400 font-medium truncate uppercase tracking-tighter">
                        {album?.title || "Archive Recording"}
                    </p>
                </div>
            </div>
            <ChevronRight className={`w-3 h-3 flex-shrink-0 transition-transform ${isActive ? 'translate-x-1 text-amber-500' : 'text-stone-300 group-hover:translate-x-1'}`} />
        </button>
    );
};

const Sidebar: React.FC<{ 
  onSelectAlbum: (id: string | null) => void; 
  onSelectTribute: () => void;
  selectedAlbumId: string | null;
  isTributeSelected: boolean;
}> = ({ onSelectAlbum, onSelectTribute, selectedAlbumId, isTributeSelected }) => {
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
    <aside className="w-64 border-r border-stone-200 h-screen overflow-y-auto bg-stone-50 hidden md:block flex-shrink-0 z-20">
      <div className="p-6 sticky top-0 bg-stone-50/95 backdrop-blur z-20 border-b border-stone-100">
        <h1 className="text-lg font-bold serif-font text-stone-800 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-amber-800" />
          Archive
        </h1>
        <div className="flex items-center gap-2 mt-1 opacity-60">
            <Library className="w-3 h-3 text-amber-600" />
            <span className="text-[8px] text-stone-500 uppercase tracking-[0.2em] font-black">{ALBUMS.length} ALBUMS</span>
        </div>
      </div>
      
      <nav className="p-3">
        <div className="space-y-1 mb-8">
            <button 
                onClick={() => onSelectAlbum(null)}
                className={`flex items-center gap-2 w-full p-3 rounded-xl transition-all ${!selectedAlbumId && !isTributeSelected ? 'bg-amber-100 text-amber-900 shadow-sm' : 'hover:bg-stone-200 text-stone-500'}`}
            >
                <Compass className="w-4 h-4" />
                <span className="font-bold text-xs tracking-tight">Digital Librarian</span>
            </button>
            <button 
                onClick={onSelectTribute}
                className={`flex items-center gap-2 w-full p-3 rounded-xl transition-all ${isTributeSelected ? 'bg-amber-800 text-white shadow-md' : 'hover:bg-amber-50 text-amber-900/60'}`}
            >
                <Gem className="w-4 h-4" />
                <span className="font-bold text-xs tracking-tight">85th Anniversary Tribute</span>
            </button>
        </div>

        <div className="space-y-8 pb-20">
          {(Object.entries(groupedAlbums) as [string, Album[]][]).sort().map(([decade, albums]) => (
            <div key={decade}>
              <div className="px-2 mb-2 flex items-center gap-2">
                <span className="text-[9px] font-black text-stone-300 uppercase tracking-widest">{decade}</span>
                <div className="h-[1px] bg-stone-200 flex-1"></div>
              </div>
              <div className="space-y-0.5">
                {albums.map(album => (
                  <button
                    key={album.id}
                    onClick={() => onSelectAlbum(album.id)}
                    className={`group flex items-center justify-between w-full p-2.5 rounded-lg text-left text-xs transition-all ${selectedAlbumId === album.id ? 'bg-white text-stone-900 shadow-sm ring-1 ring-stone-200' : 'text-stone-500 hover:text-stone-800'}`}
                  >
                    <span className="truncate pr-2 font-medium">{album.title}</span>
                    <span className="text-[8px] font-mono opacity-40">{album.year}</span>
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

const TributePanel: React.FC<{ tribute: Tribute }> = ({ tribute }) => {
    const [translatedContent, setTranslatedContent] = useState<string>('');
    const [langMode, setLangMode] = useState<LanguageMode>('dual');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const translate = async () => {
            setIsLoading(true);
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
                const prompt = `Translate this commemorative poem for Joan Baez into English. Maintain the poetic and soulful tone. Use references to her music like "Diamonds and Rust" where appropriate.
                
                Content:
                ${tribute.content}
                
                Return ONLY the English translation text.`;
                
                const response = await ai.models.generateContent({
                    model: 'gemini-3-flash-preview',
                    contents: prompt,
                });
                setTranslatedContent(response.text || 'Translation unavailable.');
            } catch (err) {
                console.error(err);
                setTranslatedContent('Deeply moved by the beauty of the original, the translation engine pauses in respect. (Connection error)');
            } finally {
                setIsLoading(false);
            }
        };
        translate();
    }, [tribute.content]);

    return (
        <div className="h-full overflow-y-auto p-8 md:p-12 lg:p-20 bg-[#fdf8f0] selection:bg-amber-200">
            <div className="max-w-5xl mx-auto bg-white p-8 md:p-16 rounded-[3rem] shadow-xl border border-stone-200 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50 rounded-bl-[100%] -mr-32 -mt-32 opacity-50 -z-0" />
                
                <header className="mb-16 pb-12 border-b-2 border-amber-800/10 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <span className="text-[10px] font-black bg-amber-800 text-white px-4 py-1.5 rounded-full tracking-[0.2em] uppercase shadow-md flex items-center gap-2">
                                    <Gem className="w-3 h-3" /> Special Collection
                                </span>
                                <span className="text-[10px] font-black text-amber-900/40 uppercase tracking-widest italic">{tribute.date}</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold serif-font text-stone-900 tracking-tight leading-tight">{tribute.title}</h2>
                            <p className="text-sm font-bold text-amber-900/60 uppercase tracking-widest flex items-center gap-2">
                                <PenTool className="w-4 h-4" /> By {tribute.author}
                            </p>
                        </div>
                        <div className="flex bg-stone-100 p-1 rounded-xl border border-stone-200 shadow-inner">
                            {['en', 'dual', 'zh'].map(m => (
                                <button key={m} onClick={() => setLangMode(m as any)} className={`px-5 py-2 text-[9px] font-black rounded-lg transition-all uppercase ${langMode === m ? 'bg-white shadow-sm text-amber-900' : 'text-stone-400'}`}>
                                    {m === 'dual' ? '对照' : m === 'en' ? 'ENG' : '中文'}
                                </button>
                            ))}
                        </div>
                    </div>
                </header>

                <div className="grid lg:grid-cols-2 gap-16 md:gap-24 relative z-10">
                    {(langMode === 'zh' || langMode === 'dual') && (
                        <div className="animate-in fade-in slide-in-from-left-8 duration-700">
                            <div className="text-xl md:text-2xl leading-[2.6] whitespace-pre-wrap font-sans text-stone-800 font-light tracking-wide">
                                {tribute.content}
                            </div>
                        </div>
                    )}
                    {(langMode === 'en' || langMode === 'dual') && (
                        <div className="animate-in fade-in slide-in-from-right-8 duration-700">
                            {isLoading ? (
                                <div className="flex flex-col items-center justify-center h-64 text-stone-400 gap-4">
                                    <Loader2 className="w-8 h-8 animate-spin" />
                                    <p className="text-xs uppercase tracking-widest font-black">AI Poet Translating...</p>
                                </div>
                            ) : (
                                <div className="serif-font text-xl md:text-2xl leading-[2.4] whitespace-pre-wrap text-amber-900/80 italic font-medium">
                                    {translatedContent}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <footer className="mt-20 pt-12 border-t border-stone-100 text-center">
                    <p className="text-[10px] uppercase font-black text-stone-300 tracking-[1em]">END OF MANUSCRIPT</p>
                </footer>
            </div>
        </div>
    );
};

const LyricsPanel: React.FC<{ 
  song: Song; 
  lyricData: LyricResult | null;
  isLoading: boolean;
  error: string | null;
}> = ({ song, lyricData, isLoading, error }) => {
  const [langMode, setLangMode] = useState<LanguageMode>('dual');
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    if (!lyricData) return;
    try {
        let textToCopy = '';
        if (langMode === 'en') textToCopy = `${song.title}\n\n${lyricData.lyrics}`;
        else if (langMode === 'zh') textToCopy = `${song.title}\n\n${lyricData.translatedLyrics}`;
        else {
            const enLines = lyricData.lyrics.split('\n');
            const zhLines = lyricData.translatedLyrics.split('\n');
            textToCopy = `${song.title} - Bilingual Archive\n\n`;
            for (let i = 0; i < Math.max(enLines.length, zhLines.length); i++) {
                if (enLines[i]) textToCopy += `${enLines[i]}\n`;
                if (zhLines[i]) textToCopy += `${zhLines[i]}\n`;
                textToCopy += `\n`;
            }
        }
        await navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    } catch (err) { console.error(err); }
  }, [lyricData, langMode, song.title]);

  if (isLoading) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-12">
        <Loader2 className="w-10 h-10 animate-spin text-amber-800 opacity-20" />
        <p className="serif-font italic text-lg text-stone-400 mt-6 animate-pulse">Retrieving Manuscript...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-12 text-center max-w-lg mx-auto overflow-y-auto">
        <AlertCircle className="w-12 h-12 text-red-500 mb-6" />
        <h3 className="text-2xl font-bold text-stone-800 mb-4 serif-font">Archival Link Broken</h3>
        <p className="text-stone-500 text-sm mb-6">{error}</p>
      </div>
    );
  }

  if (!lyricData) return null;

  const album = ALBUMS.find(a => a.id === song.albumId);

  return (
    <div className="h-full overflow-y-auto p-8 md:p-12 lg:p-20 bg-white/30 selection:bg-amber-100">
      <div className="max-w-5xl mx-auto">
        <header className="mb-16 pb-12 border-b border-stone-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-[9px] font-black bg-stone-900 text-white px-3 py-1 rounded tracking-widest uppercase shadow-sm">Archive</span>
                <span className="text-[9px] font-black text-stone-400 uppercase tracking-widest">Recorded {song.year}</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold serif-font text-stone-900 tracking-tight leading-none">{song.title}</h2>
              <p className="text-xs font-bold text-amber-900/40 uppercase tracking-widest flex items-center gap-2">
                <Library className="w-3.5 h-3.5" /> {album?.title || "Independent"}
              </p>
            </div>
            
            <div className="flex flex-col items-end gap-4 shrink-0">
               <div className="flex bg-stone-100 p-1 rounded-xl border border-stone-200 shadow-sm">
                    {['en', 'dual', 'zh'].map(m => (
                        <button key={m} onClick={() => setLangMode(m as any)} className={`px-5 py-2 text-[9px] font-black rounded-lg transition-all uppercase ${langMode === m ? 'bg-white shadow-sm text-amber-900' : 'text-stone-400'}`}>
                            {m === 'dual' ? '对照' : m === 'en' ? 'ENG' : '中文'}
                        </button>
                    ))}
                </div>
                <button onClick={handleCopy} className={`flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all shadow-md active:scale-95 ${copied ? 'bg-emerald-600 text-white' : 'bg-stone-900 text-white hover:bg-stone-700'}`}>
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copied ? 'Copied' : 'Copy Lyrics'}
                </button>
            </div>
          </div>
        </header>

        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8 relative">
            <div className="absolute inset-0 bg-[linear-gradient(transparent_0%,_transparent_calc(3rem_-_1px),_#f3f3f3_3rem)] bg-[length:100%_3rem] opacity-30 -z-10 -top-4" />
            <div className={`grid gap-16 relative z-10 ${langMode === 'dual' ? 'md:grid-cols-2 md:gap-16' : 'grid-cols-1'}`}>
              {(langMode === 'en' || langMode === 'dual') && (
                <div>
                  {langMode === 'dual' && <div className="text-[9px] font-black text-amber-800/20 uppercase tracking-[0.4em] mb-8 pb-2 border-b">Archive Manuscript</div>}
                  <div className="serif-font text-xl md:text-2xl leading-[2.2] whitespace-pre-wrap text-stone-800 font-medium tracking-tight">
                    {lyricData.lyrics}
                  </div>
                </div>
              )}
              {(langMode === 'zh' || langMode === 'dual') && (
                <div>
                  {langMode === 'dual' && <div className="text-[9px] font-black text-amber-800/20 uppercase tracking-[0.4em] mb-8 pb-2 border-b">Translation</div>}
                  <div className="text-lg md:text-xl leading-[2.4] whitespace-pre-wrap font-sans text-stone-600 italic font-light tracking-wide">
                    {lyricData.translatedLyrics}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="lg:col-span-4 space-y-12">
            <div className="sticky top-12">
              <div className="bg-stone-50 p-10 rounded-[2.5rem] border border-stone-200 shadow-sm space-y-12 backdrop-blur">
                <section>
                  <h3 className="text-[10px] uppercase tracking-widest font-black text-amber-800 mb-6 flex items-center gap-3">
                    <BookOpen className="w-4 h-4" /> 艺术内涵
                  </h3>
                  <p className="text-stone-700 text-sm leading-relaxed serif-font italic">
                    {langMode === 'en' ? lyricData.meaning : lyricData.translatedMeaning}
                  </p>
                </section>
                
                <section className="pt-8 border-t border-stone-200">
                  <h3 className="text-[10px] uppercase tracking-widest font-black text-stone-500 mb-6 flex items-center gap-3">
                    <History className="w-4 h-4" /> 时代印记
                  </h3>
                  <p className="text-stone-600 text-[13px] leading-relaxed tracking-wide font-medium">
                    {langMode === 'en' ? lyricData.historicalContext : lyricData.translatedHistoricalContext}
                  </p>
                </section>

                {lyricData.sources?.length > 0 && (
                  <div className="pt-8 border-t border-stone-200">
                    <p className="text-[9px] font-black text-stone-400 mb-6 uppercase tracking-widest">Sources</p>
                    <div className="grid gap-3">
                        {lyricData.sources.map((s, i) => (
                        <a key={i} href={s.uri} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 bg-white border border-stone-100 hover:border-amber-800 rounded-xl transition-all shadow-sm group">
                            <span className="text-[10px] font-bold text-stone-700 truncate max-w-[140px]">{s.title}</span>
                            <ExternalLink className="w-3 h-3 text-stone-300 group-hover:text-amber-800" />
                        </a>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [isViewingTribute, setIsViewingTribute] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lyricData, setLyricData] = useState<LyricResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<Song[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [dynamicTracks, setDynamicTracks] = useState<{[key: string]: Song[]}>({});
  const [isLoadingTracks, setIsLoadingTracks] = useState(false);

  const currentAlbum = useMemo(() => ALBUMS.find(a => a.id === selectedAlbumId), [selectedAlbumId]);

  const displayedSongs = useMemo(() => {
    if (searchResults.length > 0) return searchResults;
    if (searchQuery.trim()) return SONGS.filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase()));
    if (selectedAlbumId) {
        const local = SONGS.filter(s => s.albumId === selectedAlbumId);
        const dynamic = dynamicTracks[selectedAlbumId] || [];
        const combined = [...local, ...dynamic];
        return combined.filter((v, i, a) => a.findIndex(t => t.title === v.title) === i);
    }
    return SONGS;
  }, [searchQuery, searchResults, selectedAlbumId, dynamicTracks]);

  // 从本地存储恢复所有已经加载过的曲目
  useEffect(() => {
    const recovered: {[key: string]: Song[]} = {};
    ALBUMS.forEach(album => {
        const cacheKey = `jb_archive_album_${album.title.replace(/\s+/g, '_').toLowerCase()}`;
        const cached = localStorage.getItem(cacheKey);
        if (cached) {
            recovered[album.id] = JSON.parse(cached).map((t: any) => ({...t, albumId: album.id}));
        }
    });
    if (Object.keys(recovered).length > 0) {
        setDynamicTracks(recovered);
    }
  }, []);

  useEffect(() => {
    if (currentAlbum && (!dynamicTracks[currentAlbum.id] || dynamicTracks[currentAlbum.id].length < 2)) {
      setIsLoadingTracks(true);
      fetchAlbumTracks(currentAlbum.title, currentAlbum.year).then(tracks => {
        setDynamicTracks(prev => ({...prev, [currentAlbum.id]: tracks.map(t => ({...t, albumId: currentAlbum.id}))}));
        setIsLoadingTracks(false);
      });
    }
  }, [selectedAlbumId, currentAlbum, dynamicTracks]);

  const handleSearchTrigger = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setIsViewingTribute(false);
    try {
      const results = await searchJoanBaezDatabase(searchQuery);
      setSearchResults(results.map((r, i) => ({ id: `cloud-${i}`, title: r.title, albumId: 'cloud', year: r.year, isCloud: true } as any)));
      setSelectedSong(null);
    } catch (err: any) { setError(err.message); } finally { setIsSearching(false); }
  };

  const handleSelectSong = useCallback(async (song: Song) => {
    setSelectedSong(song);
    setIsViewingTribute(false);
    setIsLoading(true);
    setLyricData(null);
    setError(null);
    try {
      const album = ALBUMS.find(a => a.id === song.albumId);
      const data = await fetchLyricsAndInsights(song.title, album?.title);
      setLyricData(data);
    } catch (err: any) { setError(err.message); } finally { setIsLoading(false); }
  }, []);

  const handleSelectAlbum = (id: string | null) => {
    setSelectedAlbumId(id);
    setSelectedSong(null);
    setIsViewingTribute(false);
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleOpenTribute = () => {
    setIsViewingTribute(true);
    setSelectedSong(null);
    setSelectedAlbumId(null);
  };

  return (
    <div className="flex h-screen bg-[#fdfbf7] text-stone-900 overflow-hidden font-sans">
      <Sidebar 
        onSelectAlbum={handleSelectAlbum} 
        onSelectTribute={handleOpenTribute}
        selectedAlbumId={selectedAlbumId}
        isTributeSelected={isViewingTribute}
      />
      
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-16 border-b border-stone-200 px-8 flex items-center justify-between bg-white/95 backdrop-blur z-40">
          <form onSubmit={(e) => { e.preventDefault(); handleSearchTrigger(); }} className="relative w-full max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400" />
            <input 
              type="text" 
              placeholder="Query the database..."
              className="w-full bg-stone-100/50 rounded-full py-2 pl-10 pr-24 text-xs focus:ring-2 focus:ring-amber-800/10 focus:bg-white outline-none border border-transparent focus:border-stone-200"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && <button type="submit" className="absolute right-1 top-1/2 -translate-y-1/2 bg-stone-900 text-white text-[9px] px-4 py-1.5 rounded-full font-black uppercase hover:bg-amber-800 transition-all">Search</button>}
          </form>
          <div className="flex items-center gap-4 text-right">
              <div className="hidden sm:block">
                  <p className="text-[8px] font-black text-amber-800 tracking-widest uppercase">Sync Status</p>
                  <div className="flex items-center gap-1.5 justify-end">
                      <span className={`w-1.5 h-1.5 rounded-full ${isLoadingTracks ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`} />
                      <span className="text-[9px] font-bold text-stone-400 uppercase tracking-tighter">{isLoadingTracks ? 'Syncing' : 'Online'}</span>
                  </div>
              </div>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          <div className={`w-full md:w-64 border-r border-stone-200 overflow-y-auto bg-stone-50/30 ${(selectedSong || isViewingTribute) ? 'hidden lg:block' : 'block'}`}>
            <div className="p-4 bg-stone-100/40 sticky top-0 z-10 border-b border-stone-200 flex justify-between items-center backdrop-blur">
              <span className="text-[9px] font-black uppercase text-stone-400 tracking-widest flex items-center gap-2">
                <Layers className="w-3 h-3 text-amber-800" />
                {selectedAlbumId ? 'Album' : 'Index'}
              </span>
              <span className="text-[9px] font-black text-amber-900 bg-amber-200 px-2 py-0.5 rounded-full">{displayedSongs.length}</span>
            </div>
            
            <div className="divide-y divide-stone-100">
              {isSearching ? <div className="p-12 text-center animate-pulse text-[10px] uppercase font-bold text-stone-300 tracking-widest">Searching Archive...</div> :
               displayedSongs.map(song => <SongItem key={song.id} song={song} isActive={selectedSong?.id === song.id} onClick={() => handleSelectSong(song)} isCloud={(song as any).isCloud} />)}
            </div>
          </div>

          <div className="flex-1 overflow-hidden relative">
            {isViewingTribute ? (
                <TributePanel tribute={TRIBUTE} />
            ) : !selectedSong ? (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center bg-stone-50/20">
                <div className="max-w-2xl w-full">
                    {currentAlbum ? (
                        <div className="animate-in fade-in zoom-in-95 duration-700">
                            <div className="w-48 h-48 mx-auto mb-8 rounded-3xl shadow-xl overflow-hidden border border-white ring-1 ring-stone-200">
                                <img src={currentAlbum.coverImage} className="w-full h-full object-cover grayscale" />
                            </div>
                            <h2 className="text-4xl serif-font font-bold text-stone-900 mb-4">{currentAlbum.title}</h2>
                            <p className="text-stone-400 text-[10px] font-black uppercase tracking-[0.4em] mb-12 italic">{currentAlbum.year} Archival Recording</p>
                        </div>
                    ) : (
                        <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
                            <ShieldCheck className="w-16 h-16 text-amber-800/20 mx-auto mb-8" />
                            <h2 className="text-4xl md:text-6xl serif-font font-bold text-stone-900 mb-6 italic tracking-tight">Joan Baez Archive</h2>
                            <p className="text-stone-400 text-[10px] uppercase tracking-[0.8em] font-black py-8 border-y border-stone-100 mb-12">The Digital Folk Heritage Project</p>
                            <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
                                {DEEP_CUTS.map((cut, idx) => (
                                    <button key={idx} onClick={() => {setSearchQuery(cut.title); handleSearchTrigger();}} className="p-6 bg-white rounded-2xl border border-stone-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all text-left group">
                                        <h4 className="font-bold text-xs text-stone-800 mb-1">{cut.title}</h4>
                                        <p className="text-[8px] text-stone-400 font-bold uppercase tracking-widest truncate">{cut.context}</p>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
              </div>
            ) : <LyricsPanel song={selectedSong} lyricData={lyricData} isLoading={isLoading} error={error} />}
          </div>
        </div>
      </main>
    </div>
  );
}
