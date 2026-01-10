
import { GoogleGenAI } from "@google/genai";
import { LyricResult, SourceLink } from "../types";

/**
 * 清洗并获取 API Key，防止因复制粘贴带来的空格导致 400 错误
 */
const getCleanKey = () => {
  const key = process.env.API_KEY;
  return key ? key.trim() : "";
};

const CACHE_PREFIX = "jb_archive_";

export const fetchLyricsAndInsights = async (songTitle: string, albumTitle?: string): Promise<LyricResult> => {
  const apiKey = getCleanKey();
  if (!apiKey) {
    throw new Error("环境变量 API_KEY 未配置，请在 Vercel 中设置。");
  }

  const ai = new GoogleGenAI({ apiKey });
  const safeTitle = (songTitle || 'unknown').trim();
  const safeAlbum = (albumTitle || 'unknown').trim();
  const cacheKey = `${CACHE_PREFIX}${safeTitle}_${safeAlbum}`.replace(/\s+/g, '_').toLowerCase();
  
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
  Language: English lyrics, Simplified Chinese for all translations. Use Google Search to ensure accuracy.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { tools: [{ googleSearch: {} }] },
    });

    const text = response.text || "";
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("AI 档案读取失败：响应格式不正确。");
    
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

export const searchJoanBaezDatabase = async (query: string): Promise<{ title: string; album: string; year: string }[]> => {
  const apiKey = getCleanKey();
  if (!apiKey) return [];
  
  const ai = new GoogleGenAI({ apiKey });
  const prompt = `Search Joan Baez songs for query: "${query}". Return a JSON array of objects: [{ "title": "...", "album": "...", "year": "..." }]. Only return the JSON.`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt
    });

    const text = response.text || "";
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    return jsonMatch ? JSON.parse(jsonMatch[0]) : [];
  } catch (e) {
    console.error("Search Error:", e);
    return [];
  }
};
