import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronRight,
  Disc,
  ExternalLink,
  Gem,
  Heart,
  Library,
  Menu,
  MessageCircle,
  Music,
  PenTool,
  Search,
  X,
} from 'lucide-react';
import { ALBUMS, DIAMONDS_ALBUM, DIAMONDS_TRACKS, DIAMONDS_VERSE_MEANING, DIAMONDS_MEDLEY_FULL, EARLY_ALBUM_INTROS, EARLY_TRACK_CONTENT, TRIBUTE, ArchiveAlbum } from './archiveData';
import { ALBUM_COVERS } from './covers';

type LanguageMode = 'en' | 'zh' | 'dual';
type View = 'album' | 'tribute' | 'guestbook' | 'guestbook-admin';

const TYPE_LABEL: Record<ArchiveAlbum['type'], string> = {
  studio: '录音室专辑',
  live: '现场专辑',
  soundtrack: '原声专辑',
};

const TOTAL_TRACKS = ALBUMS.reduce((sum, album) => sum + album.tracks.length, 0);
const FEATURED_ID = 'diamonds-rust';

function decadeLabel(year: number) {
  return `${Math.floor(year / 10) * 10}s`;
}

const AlbumThumb: React.FC<{ album: ArchiveAlbum }> = ({ album }) => {
  const [failed, setFailed] = useState(false);
  const src = ALBUM_COVERS[album.id];
  if (!src || failed) {
    return (
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-[10px] font-black ${
          album.id === FEATURED_ID ? 'bg-amber-800 text-white' : 'bg-stone-200 text-stone-600'
        }`}
      >
        {album.year}
      </span>
    );
  }
  return (
    <img
      src={src}
      alt={`《${album.title}》专辑封面`}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-11 w-11 shrink-0 rounded-md object-cover shadow-sm"
    />
  );
};

const AlbumCoverArt: React.FC<{ album: ArchiveAlbum }> = ({ album }) => {
  const [failed, setFailed] = useState(false);
  const src = ALBUM_COVERS[album.id];
  if (src && !failed) {
    return (
      <img
        src={src}
        alt={`《${album.title}》专辑封面`}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-44 w-44 shrink-0 rounded-[1.5rem] object-cover shadow-2xl md:h-56 md:w-56"
      />
    );
  }
  return (
    <div className="flex h-44 w-44 shrink-0 flex-col justify-between rounded-[1.5rem] bg-stone-900 p-5 text-amber-50 shadow-2xl md:h-56 md:w-56">
      <Disc className="h-8 w-8 text-amber-300" />
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-300">Joan Baez</p>
        <p className="serif-font mt-2 text-2xl font-bold leading-tight">{album.title}</p>
        <p className="mt-2 text-sm text-stone-300">{album.year}</p>
      </div>
    </div>
  );
};

const Sidebar: React.FC<{
  selectedAlbumId: string;
  view: View;
  onSelectAlbum: (id: string) => void;
  onSelectTribute: () => void;
  onSelectGuestbook: () => void;
}> = ({ selectedAlbumId, view, onSelectAlbum, onSelectTribute, onSelectGuestbook }) => {
  const grouped = useMemo(() => {
    const groups = new Map<string, ArchiveAlbum[]>();
    for (const album of ALBUMS) {
      const key = decadeLabel(album.year);
      groups.set(key, [...(groups.get(key) || []), album]);
    }
    return [...groups.entries()];
  }, []);

  return (
    <div className="flex h-full flex-col bg-stone-50">
      <div className="border-b border-stone-200 p-6">
        <h1 className="serif-font flex items-center gap-2 text-xl font-bold text-stone-800">
          <Library className="h-5 w-5 text-amber-800" />
          Joan Baez Archive
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-stone-500">
          琼·贝兹歌词档案 · 完整收录公开发表{ALBUMS.length}张专辑 · {TOTAL_TRACKS}首歌
        </p>
        <p className="mt-1 text-xs leading-relaxed text-stone-400">
          已过版权保护期的歌曲提供完整中文翻译；其余歌曲提供逐段中文大意、关键句翻译，并附原文歌词链接。
        </p>
        <button
          onClick={() => onSelectAlbum(FEATURED_ID)}
          className="mt-4 flex w-full items-center gap-2 rounded-xl bg-amber-800 px-4 py-3 text-left text-sm font-bold text-white shadow-sm transition hover:bg-amber-900"
        >
          <Gem className="h-4 w-4 shrink-0" />
          <span>
            主打专辑
            <span className="block text-xs font-medium text-amber-100">钻石与铁锈 · Diamonds &amp; Rust</span>
          </span>
        </button>
        <button
          onClick={onSelectTribute}
          className={`mt-2 flex w-full items-center gap-2 rounded-xl border px-4 py-3 text-left text-sm font-bold transition ${
            view === 'tribute'
              ? 'border-amber-700 bg-amber-50 text-amber-900'
              : 'border-stone-200 bg-white text-stone-700 hover:border-amber-300'
          }`}
        >
          <Heart className="h-4 w-4 shrink-0 text-amber-700" />
          <span>
            永恒与一日
            <span className="block text-xs font-medium text-stone-500">献给琼·贝兹 85 岁生日</span>
          </span>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-4" aria-label="专辑列表">
        {grouped.map(([decade, albums]) => (
          <div key={decade} className="mb-5">
            <h2 className="mb-2 px-2 text-[11px] font-black uppercase tracking-[0.2em] text-stone-400">{decade}</h2>
            <div className="space-y-1">
              {albums.map((album) => {
                const active = view === 'album' && album.id === selectedAlbumId;
                return (
                  <button
                    key={album.id}
                    onClick={() => onSelectAlbum(album.id)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition ${
                      active ? 'bg-amber-100 text-amber-950' : 'text-stone-700 hover:bg-white'
                    }`}
                  >
                    <AlbumThumb album={album} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{album.title}</span>
                      <span className="block text-[11px] text-stone-400">
                        {album.year} · {TYPE_LABEL[album.type]} · {album.tracks.length} 首
                      </span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-stone-300" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
      <div className="border-t border-stone-200 px-6 py-4">
        <button
          onClick={onSelectGuestbook}
          className={`flex items-center gap-1.5 text-xs transition hover:text-amber-800 ${
            view === 'guestbook' ? 'font-bold text-amber-900' : 'text-stone-500'
          }`}
        >
          <MessageCircle className="h-3.5 w-3.5" />
          歌迷留言板
          <span className="text-stone-400">· 来都来了，留句话</span>
        </button>
      </div>
    </div>
  );
};


const TributePlayer: React.FC = () => {
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const audioRef = useRef<HTMLAudioElement>(null);

  const load = async () => {
    setState('loading');
    try {
      const res = await fetch('/yongheng-yu-yiri.b64.txt');
      if (!res.ok) throw new Error(String(res.status));
      const b64 = (await res.text()).replace(/\s/g, '');
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([bytes], { type: 'audio/mpeg' }));
      if (audioRef.current) {
        audioRef.current.src = url;
        setState('ready');
        await audioRef.current.play().catch(() => undefined);
      }
    } catch {
      setState('error');
    }
  };

  return (
    <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
      <p className="flex items-center gap-2 text-sm font-bold text-amber-950">
        <Music className="h-4 w-4" /> 《永恒与一日》完整版
      </p>
      <p className="mt-1 text-xs text-stone-500">词：柏拉那 · Suno 制作 · 英文演唱</p>
      {state !== 'ready' && (
        <button
          onClick={load}
          disabled={state === 'loading'}
          className="mt-4 rounded-full bg-amber-800 px-6 py-2.5 text-sm font-bold text-white shadow transition hover:bg-amber-900 disabled:opacity-60"
        >
          {state === 'loading' ? '正在加载歌曲…' : state === 'error' ? '加载失败，点这里重试' : '▶ 播放这首歌'}
        </button>
      )}
      <audio ref={audioRef} controls preload="none" className={state === 'ready' ? 'mt-4 w-full' : 'hidden'} />
    </div>
  );
};

const TributePanel: React.FC<{ onOpenGuestbook?: () => void }> = ({ onOpenGuestbook }) => {
  const [langMode, setLangMode] = useState<LanguageMode>('dual');
  return (
    <main className="h-full overflow-y-auto bg-[#fdf8f0] p-5 md:p-12 lg:p-20">
      <article className="mx-auto max-w-5xl rounded-[2rem] border border-stone-200 bg-white p-6 shadow-xl md:rounded-[3rem] md:p-16">
        <header className="mb-10 border-b-2 border-amber-800/10 pb-8 md:mb-16 md:pb-12">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 rounded-full bg-amber-800 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-md">
              <Gem className="h-3 w-3" /> Special Collection
            </span>
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-900/40">{TRIBUTE.date}</span>
          </div>
          <h2 className="serif-font text-3xl font-bold leading-tight tracking-tight text-stone-900 md:text-5xl">
            {TRIBUTE.title}
          </h2>
          <p className="mt-4 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-amber-900/60">
            <PenTool className="h-4 w-4" /> By {TRIBUTE.author}
          </p>
          <div className="mt-6 border-l-2 border-amber-300 pl-4">
            <p className="serif-font leading-loose text-stone-700">
              2026年1月9号是我们的民谣女神琼·贝兹85岁的生日，你第一次听到《钻石与铁锈》是在什么时候？那个陪你听歌的人还在吗？想起她，我就会想起希腊电影导演安哲·罗普洛斯和艾莲妮·卡兰德若合作的杰作《永恒与一日》（多像钻石与铁锈啊），于是就以此为题，写下这首歌，遥远的东方的祝福，送给听不到它的Joanie。
            </p>
          </div>
          <TributePlayer />
          <div className="mt-8 inline-flex rounded-xl border border-stone-200 bg-stone-100 p-1 shadow-inner">
            {(['en', 'dual', 'zh'] as LanguageMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setLangMode(mode)}
                className={`rounded-lg px-5 py-2 text-[11px] font-black uppercase transition-all ${
                  langMode === mode ? 'bg-white text-amber-900 shadow-sm' : 'text-stone-400'
                }`}
              >
                {mode === 'dual' ? '对照' : mode === 'en' ? 'ENG' : '中文'}
              </button>
            ))}
          </div>
        </header>

        <div className={`grid gap-10 ${langMode === 'dual' ? 'lg:grid-cols-2' : ''}`}>
          {langMode !== 'en' && (
            <section>
              <h3 className="mb-5 text-xs font-black uppercase tracking-[0.25em] text-amber-800">中文原作</h3>
              <div className="serif-font whitespace-pre-line text-lg leading-loose text-stone-800">{TRIBUTE.content_zh}</div>
            </section>
          )}
          {langMode !== 'zh' && (
            <section>
              <h3 className="mb-5 text-xs font-black uppercase tracking-[0.25em] text-amber-800">English Translation</h3>
              <div className="serif-font whitespace-pre-line text-lg leading-loose text-stone-700">{TRIBUTE.content_en}</div>
            </section>
          )}
        </div>
      </article>
      <SiteFooter onOpenGuestbook={onOpenGuestbook} />
    </main>
  );
};


type GuestMessage = { id: string; name: string; role?: string; content: string; createdAt: string; seed?: boolean };

const GuestbookPanel: React.FC = () => {
  const [messages, setMessages] = useState<GuestMessage[]>([]);
  const [token, setToken] = useState('');
  const [enabledGb, setEnabledGb] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [content, setContent] = useState('');
  const [website, setWebsite] = useState('');
  const [notice, setNotice] = useState('');
  const [sending, setSending] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const load = async () => {
    try {
      const r = await fetch('/api/guestbook');
      const d = await r.json();
      setMessages(d.messages || []);
      setToken(d.token || '');
      setEnabledGb(d.enabled !== false);
    } catch {
      setNotice('留言板加载失败，刷新试试。');
    } finally {
      setLoaded(true);
    }
  };
  React.useEffect(() => { load(); }, []);

  const submit = async () => {
    if (!name.trim() || !content.trim()) { setNotice('昵称和留言都要填哦。'); return; }
    setSending(true); setNotice('');
    try {
      const r = await fetch('/api/guestbook', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, content, website, token }),
      });
      const d = await r.json();
      if (!d.ok) setNotice(d.error || '发送失败，稍后再试。');
      else if (d.status === 'published') {
        setNotice('留言上墙啦，谢谢你来。');
        setContent('');
        await load();
      } else {
        setNotice('留言已收到，稍后显示。');
        setContent('');
      }
    } catch {
      setNotice('网络好像不太顺，稍后再试。');
    } finally { setSending(false); }
  };

  return (
    <main className="h-full overflow-y-auto bg-[#fdf8f0] p-5 md:p-12 lg:p-20">
      <article className="mx-auto max-w-3xl rounded-[2rem] border border-stone-200 bg-white p-6 shadow-xl md:rounded-[3rem] md:p-12">
        <header className="mb-8 border-b-2 border-amber-800/10 pb-6">
          <h2 className="serif-font text-3xl font-bold text-stone-900 md:text-4xl">歌迷留言板</h2>
          <p className="mt-3 leading-relaxed text-stone-600">
            喜欢琼·贝兹的人不多，能在这里相认很难得。你第一次听到她是什么时候？最喜欢哪一首？留句话吧。
          </p>
        </header>

        {enabledGb ? (
          <div className="mb-10 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <div className="grid gap-3 md:grid-cols-2">
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={30} placeholder="你的昵称（必填）"
                className="rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-amber-500" />
              <input value={email} onChange={(e) => setEmail(e.target.value)} maxLength={80} placeholder="邮箱（可选，不公开）"
                className="rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-amber-500" />
            </div>
            <textarea value={content} onChange={(e) => setContent(e.target.value)} maxLength={500} rows={4}
              placeholder="写点什么……（500 字以内）"
              className="mt-3 w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm leading-relaxed outline-none focus:border-amber-500" />
            <input value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off"
              aria-hidden="true" className="hidden" placeholder="website" />
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button onClick={submit} disabled={sending}
                className="rounded-full bg-amber-800 px-6 py-2.5 text-sm font-bold text-white shadow transition hover:bg-amber-900 disabled:opacity-60">
                {sending ? '正在发送…' : '留言'}
              </button>
              {notice && <p className="text-sm text-amber-900">{notice}</p>}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-stone-400">
              无需注册。干净的留言会直接显示；带链接、联系方式或广告词的会被自动扣下待站长查看。邮箱不公开，IP 仅以加密形式保存用于防刷。
            </p>
          </div>
        ) : (
          <p className="mb-10 rounded-2xl border border-stone-200 bg-stone-50 p-5 text-sm text-stone-500">留言板暂时只读展示，站长休息中。</p>
        )}

        <div className="space-y-5">
          {!loaded && <p className="text-sm text-stone-400">正在加载留言…</p>}
          {messages.map((m) => (
            <div key={m.id} className="border-b border-stone-100 pb-5">
              <p className="flex flex-wrap items-baseline gap-2">
                <span className="font-bold text-stone-800">{m.name}</span>
                {m.role && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">{m.role}</span>}
                <span className="text-xs text-stone-400">{new Date(m.createdAt).toLocaleDateString('zh-CN')}</span>
              </p>
              <p className="serif-font mt-2 whitespace-pre-line leading-loose text-stone-700">{m.content}</p>
            </div>
          ))}
        </div>
      </article>
      <SiteFooter />
    </main>
  );
};

const GuestbookAdmin: React.FC = () => {
  const [password, setPassword] = useState('');
  const [items, setItems] = useState<any[]>([]);
  const [notice, setNotice] = useState('');
  const call = async (action: string, id?: string) => {
    const r = await fetch('/api/guestbook-admin', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password, action, id }),
    });
    const d = await r.json();
    if (!d.ok) { setNotice(d.error || '操作失败'); return null; }
    return d;
  };
  const load = async () => { const d = await call('list'); if (d) { setItems(d.items); setNotice(''); } };
  const act = async (action: string, id: string) => { const d = await call(action, id); if (d) load(); };
  const label: Record<string, string> = { held: '待审', published: '已上墙', rejected: '已自动拒绝', deleted: '已删除' };
  return (
    <main className="h-full overflow-y-auto bg-[#fdf8f0] p-5 md:p-12">
      <article className="mx-auto max-w-3xl rounded-[2rem] border border-stone-200 bg-white p-6 shadow-xl md:p-10">
        <h2 className="serif-font text-2xl font-bold">留言板后台</h2>
        <p className="mt-2 text-sm text-stone-500">站长专用。待审留言点“通过上墙”即可，广告点“删除”，刷屏的点“删除并封禁”。</p>
        <div className="mt-4 flex gap-2">
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="后台密码"
            className="flex-1 rounded-xl border border-stone-200 px-4 py-2.5 text-sm outline-none focus:border-amber-500" />
          <button onClick={load} className="rounded-full bg-amber-800 px-5 py-2.5 text-sm font-bold text-white">查看留言</button>
        </div>
        {notice && <p className="mt-3 text-sm text-red-700">{notice}</p>}
        <div className="mt-6 space-y-4">
          {items.map((m) => (
            <div key={m.id} className="rounded-2xl border border-stone-200 p-4">
              <p className="flex flex-wrap gap-2 text-sm">
                <span className="font-bold">{m.name}</span>
                <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[11px] font-bold">{label[m.status] || m.status}</span>
                <span className="text-xs text-stone-400">{new Date(m.createdAt).toLocaleString('zh-CN')}</span>
              </p>
              <p className="mt-2 whitespace-pre-line leading-relaxed text-stone-700">{m.content}</p>
              {(m.hits?.length > 0) && <p className="mt-1 text-xs text-stone-400">被拦原因：{m.hits.join('、')}</p>}
              {m.email && <p className="mt-1 text-xs text-stone-400">邮箱：{m.email}</p>}
              <div className="mt-3 flex flex-wrap gap-2">
                {m.status !== 'published' && <button onClick={() => act('approve', m.id)} className="rounded-full bg-emerald-700 px-4 py-1.5 text-xs font-bold text-white">通过上墙</button>}
                {m.status !== 'deleted' && <button onClick={() => act('delete', m.id)} className="rounded-full bg-stone-600 px-4 py-1.5 text-xs font-bold text-white">删除</button>}
                <button onClick={() => act('ban', m.id)} className="rounded-full bg-red-700 px-4 py-1.5 text-xs font-bold text-white">删除并封禁</button>
              </div>
            </div>
          ))}
        </div>
      </article>
    </main>
  );
};

const SiteFooter: React.FC<{ onOpenGuestbook?: () => void }> = ({ onOpenGuestbook }) => (
  <footer className="mx-auto max-w-5xl px-5 pb-10 pt-2 text-xs leading-relaxed text-stone-500 md:px-10">
    <div className="border-t border-stone-200 pt-6">
      <p className="font-bold text-stone-700">关于本站</p>
      <p className="mt-2">
        本站为非盈利个人歌迷站，由一位中国歌迷出于喜爱自费维护，与 Joan Baez 本人及其唱片公司、出版社无任何关联，不出售任何商品，不投放广告。
      </p>
      <p className="mt-2">
        站内中文内容为歌迷原创的歌曲背景介绍、逐段大意与少量关键句翻译，旨在帮助不懂英文/西班牙文的中国歌迷理解歌曲。受版权保护歌曲的完整原文歌词不在本站刊载；能找到正规原文页时，本站会提供指向 Shazam、Apple Music 等平台的外部链接，歌词版权归词曲作者及相关权利方所有。已进入公有领域的传统歌曲，本站提供完整中文翻译。
      </p>
      <p className="mt-2">
        如您是相关权利方，认为本站任何内容侵犯了您的权益，请发邮件到
        <a className="mx-1 underline decoration-amber-300 underline-offset-2 hover:text-amber-800" href="mailto:dazhuang025@gmail.com">dazhuang025@gmail.com</a>
        联系站长，我们将在收到通知后尽快核实并删除或更正相关内容。
      </p>
      <p className="mt-2">
        专辑封面图片版权归原唱片公司及相关权利方所有，本站仅作介绍与识别之用，图片由 Apple Music、Cover Art Archive 等来源提供。
      </p>
      <p className="mt-4">
        <span className="font-bold text-stone-700">站长：柏拉那</span>
        <span className="mx-2 text-stone-300">·</span>
        <span className="font-bold text-stone-700">共创AI伙伴：木木</span>
      </p>
      <p className="mt-2">
        <span className="font-bold text-stone-700">联系站长</span>
        <span className="mx-2 text-stone-300">·</span>
        <a className="underline decoration-amber-300 underline-offset-2 hover:text-amber-800" href="mailto:18208136@qq.com">18208136@qq.com</a>
        <span className="mx-2 text-stone-300">·</span>
        <a className="underline decoration-amber-300 underline-offset-2 hover:text-amber-800" href="mailto:dazhuang025@gmail.com">dazhuang025@gmail.com</a>
        <span className="mx-2 text-stone-300">·</span>
        微信号：sardus
      </p>
      {onOpenGuestbook && (
        <p className="mt-3">
          <button
            onClick={onOpenGuestbook}
            className="underline decoration-amber-300 underline-offset-2 transition hover:text-amber-800"
          >
            歌迷留言板
          </button>
          <span className="text-stone-400"> · 来都来了，留句话</span>
        </p>
      )}
      <p className="mt-4 text-center text-stone-400">一个中国小迷弟，为喜欢了很多年的琼·贝兹做的档案。</p>
    </div>
  </footer>
);

export default function App() {
  const [view, setView] = useState<View>(() => (typeof window !== 'undefined' && window.location.hash === '#guestbook-admin' ? 'guestbook-admin' : 'album'));
  const [selectedAlbumId, setSelectedAlbumId] = useState(FEATURED_ID);
  const [selectedTrack, setSelectedTrack] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const album = ALBUMS.find((item) => item.id === selectedAlbumId) || ALBUMS[0];
  const isFeatured = album.id === FEATURED_ID;
  const query = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!query) return [];
    const results: { album: ArchiveAlbum; trackIndex: number | null; label: string }[] = [];
    for (const item of ALBUMS) {
      if (item.title.toLowerCase().includes(query) || String(item.year).includes(query)) {
        results.push({ album: item, trackIndex: null, label: `${item.title} (${item.year})` });
      }
      item.tracks.forEach((track, index) => {
        if (track.toLowerCase().includes(query)) {
          results.push({ album: item, trackIndex: index, label: track });
        }
      });
    }
    return results.slice(0, 120);
  }, [query]);

  const selectAlbum = (id: string, trackIndex: number | null = null) => {
    setSelectedAlbumId(id);
    setSelectedTrack(trackIndex);
    setView('album');
    setSearchQuery('');
    setMobileNavOpen(false);
  };

  const earlyContent = selectedTrack !== null ? EARLY_TRACK_CONTENT[`${album.id}::${album.tracks[selectedTrack]}`] : undefined;
  const diamondsDetail = isFeatured && selectedTrack !== null ? DIAMONDS_TRACKS[selectedTrack] : null;
  const detail = diamondsDetail
    ? {
        title: diamondsDetail.title,
        songwriters: diamondsDetail.songwriters,
        theme_zh: diamondsDetail.theme_zh,
        interpretation_zh: diamondsDetail.interpretation_zh,
        key_line_original: diamondsDetail.key_line_en,
        key_line_zh: diamondsDetail.key_line_zh,
        listening_note_zh: diamondsDetail.listening_note_zh,
        sources: diamondsDetail.sources,
        verse_sections: DIAMONDS_VERSE_MEANING[diamondsDetail.title]?.sections || null,
        structure_note_zh: DIAMONDS_VERSE_MEANING[diamondsDetail.title]?.structure_uncertainty_zh || '',
        lyrics_link: DIAMONDS_VERSE_MEANING[diamondsDetail.title]?.lyrics_link || null,
        full_translation:
          diamondsDetail.title === 'I Dream of Jeannie / Danny Boy (Medley)'
            ? {
                background_zh: DIAMONDS_MEDLEY_FULL.background_zh,
                verse_selection_note_zh: DIAMONDS_MEDLEY_FULL.verse_selection_note_zh,
                source_url: '',
                sections: DIAMONDS_MEDLEY_FULL.sections.map((section) => ({
                  heading_zh: section.heading_zh,
                  lines: section.lines.map((line) => ({ original: line.en, zh: line.zh })),
                })),
              }
            : null,
        category: '',
        performer_zh: '',
      }
    : earlyContent
      ? { ...earlyContent, structure_note_zh: '' }
      : null;

  return (
    <div className="flex h-screen overflow-hidden bg-[#fdfbf7] text-stone-900">
      <aside className="hidden w-80 shrink-0 border-r border-stone-200 md:block">
        <Sidebar
          selectedAlbumId={selectedAlbumId}
          view={view}
          onSelectAlbum={(id) => selectAlbum(id)}
          onSelectTribute={() => {
            setView('tribute');
            setMobileNavOpen(false);
          }}
          onSelectGuestbook={() => {
            setView('guestbook');
            setMobileNavOpen(false);
          }}
        />
      </aside>

      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button aria-label="关闭专辑列表" className="absolute inset-0 bg-stone-950/40" onClick={() => setMobileNavOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-[86vw] max-w-sm shadow-2xl">
            <button
              aria-label="关闭"
              onClick={() => setMobileNavOpen(false)}
              className="absolute right-3 top-3 z-10 rounded-full bg-white p-2 text-stone-600 shadow"
            >
              <X className="h-5 w-5" />
            </button>
            <Sidebar
              selectedAlbumId={selectedAlbumId}
              view={view}
              onSelectAlbum={(id) => selectAlbum(id)}
              onSelectTribute={() => {
                setView('tribute');
                setMobileNavOpen(false);
              }}
              onSelectGuestbook={() => {
                setView('guestbook');
                setMobileNavOpen(false);
              }}
            />
          </aside>
        </div>
      )}

      <section className="flex min-w-0 flex-1 flex-col">
        <header className="z-20 flex items-center gap-3 border-b border-stone-200 bg-[#fdfbf7]/95 px-4 py-3 backdrop-blur md:px-8">
          <button
            onClick={() => setMobileNavOpen(true)}
            className="flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-2 text-sm font-bold text-stone-700 shadow-sm md:hidden"
          >
            <Menu className="h-4 w-4" /> 专辑
          </button>
          <div className="relative min-w-0 flex-1 md:max-w-xl">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="搜索专辑或歌曲，例如 Diamonds、Jesse、1975"
              className="w-full rounded-full border border-stone-200 bg-white py-2.5 pl-10 pr-4 text-sm shadow-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
            />
          </div>
        </header>

        {query ? (
          <main className="flex-1 overflow-y-auto p-5 md:p-10">
            <div className="mx-auto max-w-4xl">
              <h2 className="serif-font text-3xl font-bold">搜索结果</h2>
              <p className="mt-2 text-sm text-stone-500">在 {ALBUMS.length} 张专辑、{TOTAL_TRACKS} 首歌里找到 {searchResults.length} 条。</p>
              <div className="mt-6 divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white shadow-sm">
                {searchResults.length === 0 && <p className="p-6 text-stone-500">没有找到，换个歌名试试。</p>}
                {searchResults.map((result, index) => (
                  <button
                    key={`${result.album.id}-${result.trackIndex}-${index}`}
                    onClick={() => selectAlbum(result.album.id, result.trackIndex)}
                    className="flex w-full items-center gap-3 px-5 py-4 text-left transition hover:bg-amber-50"
                  >
                    {result.trackIndex === null ? <Disc className="h-5 w-5 text-amber-700" /> : <Music className="h-5 w-5 text-amber-700" />}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{result.label}</span>
                      <span className="block text-xs text-stone-400">
                        {result.album.title} · {result.album.year} · {TYPE_LABEL[result.album.type]}
                      </span>
                    </span>
                    <ChevronRight className="h-4 w-4 text-stone-300" />
                  </button>
                ))}
              </div>
            </div>
          </main>
        ) : view === 'guestbook-admin' ? (
          <GuestbookAdmin />
        ) : view === 'guestbook' ? (
          <GuestbookPanel />
        ) : view === 'tribute' ? (
          <TributePanel onOpenGuestbook={() => { setView('guestbook'); setMobileNavOpen(false); }} />
        ) : selectedTrack !== null ? (
          <main className="flex-1 overflow-y-auto p-5 md:p-10">
            <div className="mx-auto max-w-4xl">
              <button
                onClick={() => setSelectedTrack(null)}
                className="mb-6 flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-bold text-stone-700 shadow-sm hover:border-amber-300"
              >
                <ArrowLeft className="h-4 w-4" /> 回到《{album.title}》
              </button>

              <p className="text-xs font-black uppercase tracking-[0.25em] text-amber-800">
                {album.title} · {album.year} · 第 {selectedTrack + 1} 首
              </p>
              <h2 className="serif-font mt-3 text-4xl font-bold leading-tight md:text-5xl">{album.tracks[selectedTrack]}</h2>

              {detail ? (
                <article className="mt-8 space-y-8 rounded-[2rem] border border-stone-200 bg-white p-6 shadow-xl md:p-10">
                  <div>
                    <h3 className="mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-amber-800">
                      <BookOpen className="h-4 w-4" /> 这首歌在唱什么
                    </h3>
                    <p className="text-lg leading-relaxed text-stone-800">{detail.theme_zh}</p>
                    <p className="mt-3 text-sm text-stone-500">词曲：{detail.songwriters.join('、')}</p>
                    {detail.performer_zh && <p className="mt-1 text-sm font-semibold text-amber-900">演唱：{detail.performer_zh}</p>}
                  </div>

                  <blockquote className="rounded-2xl bg-amber-50 p-6 text-center">
                    <p className="serif-font text-xl italic text-amber-950">“{detail.key_line_original}”</p>
                    <p className="mt-2 font-semibold text-amber-900">{detail.key_line_zh}</p>
                  </blockquote>

                  <div>
                    <h3 className="mb-3 text-xs font-black uppercase tracking-[0.25em] text-amber-800">中文解读</h3>
                    <p className="leading-loose text-stone-700">{detail.interpretation_zh}</p>
                  </div>

                  {detail.verse_sections && (
                    <div>
                      <h3 className="mb-4 text-xs font-black uppercase tracking-[0.25em] text-amber-800">逐段中文大意</h3>
                      <div className="space-y-4">
                        {detail.verse_sections.map((section) => (
                          <section key={section.label_zh} className="rounded-2xl bg-stone-50 p-5">
                            <h4 className="mb-2 font-bold text-amber-900">{section.label_zh}</h4>
                            <p className="leading-loose text-stone-700">{section.meaning_zh}</p>
                          </section>
                        ))}
                      </div>
                      {detail.structure_note_zh && (
                        <p className="mt-3 text-xs leading-relaxed text-stone-400">{detail.structure_note_zh}</p>
                      )}
                      {detail.lyrics_link && (
                        <a
                          href={detail.lyrics_link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-5 inline-flex items-center gap-2 rounded-full bg-amber-800 px-6 py-3 text-sm font-bold text-white shadow transition hover:bg-amber-900"
                        >
                          <ExternalLink className="h-4 w-4" />
                          {detail.lyrics_link.label}
                        </a>
                      )}
                      {detail.lyrics_link?.notes && (
                        <p className="mt-2 text-xs leading-relaxed text-stone-400">{detail.lyrics_link.notes}</p>
                      )}
                      {!detail.lyrics_link && (
                        <p className="mt-5 rounded-2xl bg-stone-50 p-4 text-sm leading-relaxed text-stone-500">
                          {album.id === 'baptism-a-journey-through-our-time'
                            ? '这首诗暂时没有找到正规的原文页面，先看上面的中文大意。'
                            : detail.theme_zh.startsWith('现场口白') || detail.theme_zh.startsWith('口述段落')
                              ? '这段是现场口白，没有歌词页面，先看上面的中文概述。'
                              : '这首歌暂时没有找到正规的歌词页面，先看上面的中文大意。'}
                        </p>
                      )}
                      {detail.title === 'Blue Sky' && (
                        <p className="mt-2 text-xs text-stone-400">未找到可信的琼·贝兹版歌词直达页，此链接为原唱版歌词页，歌词文本与琼版基本一致。</p>
                      )}
                      {detail.title === 'Dida' && (
                        <p className="mt-2 text-xs text-stone-400">这首基本无词，是哼唱与人声即兴，所以链接是聆听页，不是歌词页。</p>
                      )}
                    </div>
                  )}

                  {detail.full_translation && (
                    <div>
                      <h3 className="mb-4 text-xs font-black uppercase tracking-[0.25em] text-amber-800">完整中文翻译（公有领域原作）</h3>
                      <p className="leading-loose text-stone-700">{detail.full_translation.background_zh}</p>
                      <p className="mt-3 rounded-2xl bg-amber-50 p-4 text-sm leading-relaxed text-stone-600">{detail.full_translation.verse_selection_note_zh}</p>
                      <div className="mt-6 space-y-8">
                        {detail.full_translation.sections.map((section) => (
                          <section key={section.heading_zh}>
                            <h4 className="mb-3 font-bold text-amber-900">{section.heading_zh}</h4>
                            <div className="space-y-3">
                              {section.lines.map((line, index) => (
                                <div key={index} className="grid gap-1 md:grid-cols-2 md:gap-6">
                                  <p className="serif-font italic leading-relaxed text-stone-500">{line.original}</p>
                                  <p className="leading-relaxed text-stone-800">{line.zh}</p>
                                </div>
                              ))}
                            </div>
                          </section>
                        ))}
                      </div>
                      {detail.full_translation.source_url && (
                        <p className="mt-4 text-xs leading-relaxed text-stone-400">
                          原文来源：
                          <a className="underline decoration-amber-300 underline-offset-2 hover:text-amber-800" href={detail.full_translation.source_url} target="_blank" rel="noreferrer">
                            公有领域文本出处
                          </a>
                          。传统歌曲版本众多，选节可能与琼的录音不完全一致。
                        </p>
                      )}
                      {detail.lyrics_link && (
                        <a
                          href={detail.lyrics_link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-5 inline-flex items-center gap-2 rounded-full bg-amber-800 px-6 py-3 text-sm font-bold text-white shadow transition hover:bg-amber-900"
                        >
                          <ExternalLink className="h-4 w-4" />
                          {detail.lyrics_link.label}
                        </a>
                      )}
                      {detail.lyrics_link?.notes && (
                        <p className="mt-2 text-xs leading-relaxed text-stone-400">{detail.lyrics_link.notes}</p>
                      )}
                    </div>
                  )}

                  <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5">
                    <h3 className="mb-2 text-xs font-black uppercase tracking-[0.25em] text-amber-800">聆听提示</h3>
                    <p className="leading-relaxed text-stone-700">{detail.listening_note_zh}</p>
                  </div>

                  <p className="text-xs leading-relaxed text-stone-400">
                    {detail.lyrics_link &&
                    /歌词|原文|原诗|诗原文|口述文本/.test(detail.lyrics_link.label) &&
                    !/整张专辑|聆听/.test(detail.lyrics_link.label)
                      ? '完整原文请点上方链接查看。'
                      : ''}
                    背景来源：
                    {detail.sources.map((source, index) => (
                      <span key={source}>
                        {index > 0 ? ' · ' : ' '}
                        <a className="underline decoration-amber-300 underline-offset-2 hover:text-amber-800" href={source} target="_blank" rel="noreferrer">
                          来源 {index + 1}
                        </a>
                      </span>
                    ))}
                  </p>
                </article>
              ) : (
                <article className="mt-8 rounded-[2rem] border border-dashed border-amber-300 bg-amber-50 p-8 text-center shadow-sm md:p-12">
                  <Music className="mx-auto h-10 w-10 text-amber-700" />
                  <h3 className="serif-font mt-4 text-2xl font-bold">这首歌的中文介绍还没写好</h3>
                  <p className="mx-auto mt-3 max-w-xl leading-relaxed text-stone-600">
                    这首歌收录在《{album.title}》（{album.year}）里，中文介绍还在慢慢写。
                  </p>
                  <button
                    onClick={() => selectAlbum(FEATURED_ID, 0)}
                    className="mt-6 rounded-full bg-amber-800 px-6 py-3 text-sm font-bold text-white shadow hover:bg-amber-900"
                  >
                    先听《钻石与铁锈》
                  </button>
                </article>
              )}
            </div>
            <SiteFooter onOpenGuestbook={() => { setView('guestbook'); setMobileNavOpen(false); }} />
          </main>
        ) : (
          <main className="flex-1 overflow-y-auto">
            <div className="border-b border-stone-200 bg-gradient-to-br from-amber-50 via-[#fdfbf7] to-stone-100 px-5 py-10 md:px-10 md:py-14">
              <div className="mx-auto flex max-w-5xl flex-col gap-8 md:flex-row md:items-end">
                <AlbumCoverArt album={album} />
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-amber-800">
                    {isFeatured && <span className="rounded-full bg-amber-800 px-3 py-1 text-white">主打专辑</span>}
                    {TYPE_LABEL[album.type]} · {album.year} · {album.tracks.length} 首歌
                  </p>
                  <h2 className="serif-font mt-3 text-4xl font-bold leading-tight md:text-6xl">{album.title}</h2>
                  {isFeatured ? (
                    <>
                      <p className="mt-2 text-xl font-semibold text-amber-900">{DIAMONDS_ALBUM.title_zh}</p>
                      <p className="mt-5 max-w-3xl leading-loose text-stone-700">{DIAMONDS_ALBUM.album_intro_zh}</p>
                    </>
                  ) : EARLY_ALBUM_INTROS[album.id] ? (
                    <p className="mt-5 max-w-3xl leading-loose text-stone-700">{EARLY_ALBUM_INTROS[album.id]}</p>
                  ) : (
                    <p className="mt-5 max-w-3xl leading-loose text-stone-600">
                      点开任意一首歌，看看它在唱什么。
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="mx-auto max-w-5xl px-5 py-8 md:px-10">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-black uppercase tracking-[0.25em] text-stone-500">
                <Music className="h-4 w-4 text-amber-700" /> 曲目
              </h3>
              <div className="divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
                {album.tracks.map((track, index) => (
                  <button
                    key={`${track}-${index}`}
                    onClick={() => setSelectedTrack(index)}
                    className="flex w-full items-center gap-4 px-5 py-4 text-left transition hover:bg-amber-50"
                  >
                    <span className="w-8 shrink-0 text-center font-mono text-sm text-stone-400">{String(index + 1).padStart(2, '0')}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-stone-800">{track}</span>
                      <span className="block text-xs text-stone-400">
                        {isFeatured
                          ? `词曲：${DIAMONDS_TRACKS[index].songwriters.join('、')}`
                          : EARLY_TRACK_CONTENT[`${album.id}::${track}`]
                            ? EARLY_TRACK_CONTENT[`${album.id}::${track}`].full_translation
                              ? '完整中文翻译'
                              : EARLY_TRACK_CONTENT[`${album.id}::${track}`].lyrics_link
                                ? '逐段中文大意 · 原文链接'
                                : '逐段中文大意'
                            : ''}
                      </span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-stone-300" />
                  </button>
                ))}
              </div>
              <SiteFooter onOpenGuestbook={() => { setView('guestbook'); setMobileNavOpen(false); }} />
            </div>
          </main>
        )}
      </section>
    </div>
  );
}
