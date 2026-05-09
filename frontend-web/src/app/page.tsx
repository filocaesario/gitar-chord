'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [songs, setSongs] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/api/songs')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setSongs(data.data);
        }
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Gagal mengambil data:", err);
        setIsLoading(false);
      });
  }, []);

  const filteredSongs = songs.filter((song) => 
    song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-stone-300 font-sans selection:bg-emerald-500 selection:text-white flex flex-col">
      
      {/* NAVBAR: Tetap Rapi di HP & Desktop */}
      <nav className="w-full bg-[#0a0a0a]/90 backdrop-blur-md border-b border-stone-800/60 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 md:h-20 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 md:gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-emerald-600 rounded-lg md:rounded-xl flex items-center justify-center shadow-lg shadow-emerald-900/50 text-white shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg>
            </div>
            <span className="text-xl md:text-2xl font-black text-white tracking-tight">
              Chord<span className="text-emerald-500">Pro</span>
            </span>
          </Link>
          
          <div className="flex items-center gap-3 md:gap-6">
            {/* Tombol Request: Muncul sebagai Ikon di HP, Teks di Desktop */}
            <Link href="/request" className="text-emerald-500 hover:text-emerald-400 font-bold text-sm md:text-base transition-colors flex items-center gap-1.5">
              <span className="text-lg">💡</span>
              <span className="hidden sm:inline">Request Lagu</span>
            </Link>
            <Link href="/admin" className="px-3 md:px-5 py-2 md:py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-lg text-xs md:text-sm border border-stone-800 transition-colors flex items-center gap-2">
              Admin
            </Link>
          </div>
        </div>
      </nav>

      {/* AREA UTAMA */}
      <main className="flex-grow max-w-6xl mx-auto w-full px-4 md:px-6 pt-10 md:pt-16 pb-20">
        
        {/* HEADER & PENCARIAN */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4 leading-tight">
            Cari. Mainkan. <span className="text-emerald-500">Nikmati.</span>
          </h1>
          <p className="text-stone-400 text-sm md:text-lg max-w-xl mb-8 md:mb-10 px-4">
            Katalog chord gitar cerdas dengan fitur auto-scroll dan transpose pintar. Temukan lagu favoritmu sekarang.
          </p>

          <div className="w-full max-w-2xl relative px-2 md:px-0">
            <div className="absolute inset-y-0 left-0 pl-6 md:pl-5 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6 text-stone-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
            <input
              type="text"
              placeholder="Cari judul atau artis..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 md:pl-14 pr-6 py-3.5 md:py-4 bg-stone-900/50 border border-stone-700 rounded-xl md:rounded-2xl text-white text-base md:text-lg focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all placeholder-stone-500"
            />
          </div>
        </div>

        {/* INFO HASIL */}
        <div className="flex items-center justify-between mb-6 border-b border-stone-800 pb-4">
          <h2 className="text-lg md:text-xl font-bold text-white">
            {searchQuery ? 'Hasil Pencarian' : 'Katalog Lagu'}
          </h2>
          <span className="text-xs md:text-sm font-semibold text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full shrink-0">
            {filteredSongs.length} Lagu
          </span>
        </div>

        {/* GRID LAGU */}
        {isLoading ? (
          <div className="py-20 flex flex-col items-center justify-center text-emerald-500">
            <svg className="animate-spin h-8 w-8 md:h-10 md:w-10 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            <span className="font-mono text-xs md:text-sm tracking-widest">MEMUAT DATA...</span>
          </div>
        ) : filteredSongs.length === 0 ? (
          <div className="py-16 md:py-20 text-center bg-stone-900/30 rounded-2xl border border-stone-800 border-dashed px-4">
            <div className="text-4xl md:text-5xl mb-4">🎵</div>
            <h3 className="text-lg md:text-xl font-bold text-white mb-2">Lagu tidak ditemukan</h3>
            <p className="text-stone-500 mb-6 text-sm md:text-base">Belum ada chord untuk pencarian tersebut.</p>
            <Link href="/request" className="inline-block px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-colors shadow-lg shadow-emerald-900/40 text-sm">
              Request Lagu Ini
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {filteredSongs.map((song) => (
              <Link href={`/song/${song.id}`} key={song.id} className="block group">
                <div className="p-4 md:p-5 rounded-xl md:rounded-2xl bg-stone-900/40 border border-stone-800 group-hover:bg-stone-800 group-hover:border-stone-600 transition-all duration-200 h-full flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div className="overflow-hidden">
                      <h3 className="text-base md:text-lg font-bold text-white truncate mb-1 group-hover:text-emerald-400 transition-colors">
                        {song.title}
                      </h3>
                      <p className="text-xs md:text-sm font-medium text-stone-500 truncate">
                        {song.artist}
                      </p>
                    </div>
                    <div className="w-8 h-8 md:w-10 md:h-10 flex-shrink-0 rounded-full bg-stone-950 border border-stone-700 flex items-center justify-center text-stone-400 group-hover:bg-emerald-500 group-hover:text-white group-hover:border-emerald-500 transition-all duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5 ml-0.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      {/* FOOTER: Kembali Ditambahkan */}
      <footer className="w-full bg-[#0a0a0a] border-t border-stone-800/60 py-10 mt-auto">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-stone-800 rounded flex items-center justify-center text-emerald-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z" /></svg>
              </div>
              <span className="text-lg font-black text-white tracking-tighter">ChordPro</span>
            </div>
            <p className="text-stone-500 text-xs md:text-sm font-medium">
              Platform chord gitar digital terbaik untuk musisi Indonesia.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-2 text-xs md:text-sm font-bold text-stone-600">
            <div className="flex gap-4 mb-1">
              <Link href="/request" className="hover:text-emerald-500 transition-colors">Request</Link>
              <Link href="/admin" className="hover:text-emerald-500 transition-colors">Admin</Link>
            </div>
            <p>© {new Date().getFullYear()} ChordPro Team. Made with Passion 🎸</p>
          </div>
        </div>
      </footer>
      
    </div>
  );
}