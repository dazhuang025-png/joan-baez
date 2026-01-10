
import { GoogleGenAI } from "@google/genai";
import { LyricResult, SourceLink, Song } from "../types";

const getCleanKey = () => {
  const key = process.env.API_KEY;
  return key ? key.trim() : "";
};

const CACHE_PREFIX = "jb_archive_";

export const fetchLyricsAndInsights = async (songTitle: string, albumTitle?: string): Promise<LyricResult> => {
  const apiKey = getCleanKey();
  if (!apiKey) throw new Error("API_KEY not configured.");

  const ai = new GoogleGenAI({ apiKey });
  const safeTitle = (songTitle || 'unknown').trim();
  const safeAlbum = (albumTitle || 'unknown').trim();
  const cacheKey = `${CACHE_PREFIX}lyrics_${safeTitle}_${safeAlbum}`.replace(/\s+/g, '_').toLowerCase();
  
  const cached = localStorage.getItem(cacheKey);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (e) {
      localStorage.removeItem(cacheKey);
    }
  }

  const prompt = `Task: Provide lyrics and analysis for Joan Baez song "${safeTitle}" from album "${safeAlbum}".
  Return JSON: { "lyrics": "...", "translatedLyrics": "...", "meaning": "...", "translatedMeaning": "...", "historicalContext": "...", "translatedHistoricalContext": "..." }.
  Language: English lyrics, Simplified Chinese for all translations. Use Google Search to ensure accuracy. Include the full, authentic lyrics.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { tools: [{ googleSearch: {} }] },
    });

    const text = response.text || "";
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Format error in AI response.");
    
    const data = JSON.parse(jsonMatch[0]);
    const sources: SourceLink[] = [];
    const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
    if (groundingMetadata?.groundingChunks) {
      groundingMetadata.groundingChunks.forEach((chunk: any) => {
        if (chunk.web) sources.push({ uri: chunk.web.uri, title: chunk.web.title || 'Archival Link' });
      });
    }

    const result: LyricResult = {
      lyrics: data.lyrics || "Lyrics unavailable.",
      translatedLyrics: data.translatedLyrics || "暂无翻译",
      meaning: data.meaning || "No interpretation.",
      translatedMeaning: data.translatedMeaning || "暂无解析",
      historicalContext: data.historicalContext || "No context.",
      translatedHistoricalContext: data.translatedHistoricalContext || "暂无背景信息",
      sources: sources.filter((v, i, a) => a.findIndex(t => t.uri === v.uri) === i)
    };

    localStorage.setItem(cacheKey, JSON.stringify(result));
    return result;
  } catch (e: any) {
    console.error("Gemini Error:", e);
    throw e;
  }
};

export const fetchAlbumTracks = async (albumTitle: string, year: string): Promise<Song[]> => {
  const cacheKey = `${CACHE_PREFIX}album_${albumTitle.replace(/\s+/g, '_').toLowerCase()}`;
  const cached = localStorage.getItem(cacheKey);
  if (cached) {
    try { return JSON.parse(cached); } catch (e) { localStorage.removeItem(cacheKey); }
  }

  const apiKey = getCleanKey();
  if (!apiKey) return [];
  
  const ai = new GoogleGenAI({ apiKey });
  const prompt = `List all songs from Joan Baez's album "${albumTitle}" (${year}). 
  Return as JSON array: [{ "title": "...", "year": "${year}" }]. 
  Only return the JSON array, no other text.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    const text = response.text || "";
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) return [];
    const tracks = JSON.parse(jsonMatch[0]);
    const result = tracks.map((t: any, i: number) => ({
      id: `ai-track-${albumTitle}-${i}-${Date.now()}`,
      title: t.title,
      albumId: 'unknown',
      year: t.year || year
    }));
    
    localStorage.setItem(cacheKey, JSON.stringify(result));
    return result;
  } catch (e) {
    console.error("Tracklist Fetch Error:", e);
    return [];
  }
};

export const searchJoanBaezDatabase = async (query: string): Promise<{ title: string; album: string; year: string }[]> => {
  const apiKey = getCleanKey();
  if (!apiKey) return [];
  
  const ai = new GoogleGenAI({ apiKey });
  const prompt = `Search Joan Baez songs for query: "${query}". Return a JSON array: [{ "title": "...", "album": "...", "year": "..." }]. Use Google Search.`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { tools: [{ googleSearch: {} }] }
    });

    const text = response.text || "";
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    return jsonMatch ? JSON.parse(jsonMatch[0]) : [];
  } catch (e) {
    console.error("Search Error:", e);
    return [];
  }
};
