'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function TambahLagu() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    lyric_chord: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch('http://localhost:8000/api/songs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        alert('Lagu berhasil ditambahkan!');
        router.push('/');
      } else {
        alert('Gagal menambahkan lagu.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Terjadi kesalahan pada server.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 font-sans p-6 md:p-12 selection:bg-emerald-500 selection:text-white">
      <div className="max-w-3xl mx-auto relative">
        
        {/* Efek Glow Tipis di Background atas */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-emerald-500/10 blur-[100px] pointer-events-none"></div>

        {/* Tombol Kembali dengan Ikon */}
        <Link href="/" className="inline-flex items-center text-stone-400 hover:text-emerald-400 transition-colors font-medium text-sm mb-8 group">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Kembali ke Katalog
        </Link>

        {/* Kotak Form Utama */}
        <div className="bg-stone-900 rounded-3xl shadow-2xl border border-stone-800 p-8 md:p-12 relative overflow-hidden">
          
          <div className="mb-10 border-b border-stone-800 pb-8">
            <h1 className="text-3xl md:text-4xl font-black text-white mb-3">Tambah Lagu Baru</h1>
            <p className="text-stone-400 font-medium text-lg">Perkaya katalog dengan lagu dan chord favoritmu.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Input Judul & Artis disebelah menyebelah (Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-stone-300 mb-2">Judul Lagu</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-5 py-4 bg-stone-950 rounded-xl border border-stone-800 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all placeholder-stone-600"
                  placeholder="Contoh: Dan..."
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-300 mb-2">Nama Artis / Band</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-5 py-4 bg-stone-950 rounded-xl border border-stone-800 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all placeholder-stone-600"
                  placeholder="Contoh: Sheila On 7"
                  value={formData.artist}
                  onChange={(e) => setFormData({...formData, artist: e.target.value})}
                />
              </div>
            </div>

            {/* Input Textarea Lirik */}
            <div>
              <div className="flex justify-between items-end mb-2">
                <label className="block text-sm font-bold text-stone-300">Lirik & Chord</label>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full tracking-wider">FORMAT [CHORD]</span>
              </div>
              <textarea 
                required
                rows={12}
                className="w-full px-5 py-4 bg-stone-950 rounded-xl border border-stone-800 text-stone-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-mono text-sm leading-relaxed placeholder-stone-700 resize-y"
                placeholder="Contoh penulisan:&#10;[C]Dan... bila esok [G]datang kembali...&#10;Seperti sedia [Am]kala dimana kau bisa [Em]senyum..."
                value={formData.lyric_chord}
                onChange={(e) => setFormData({...formData, lyric_chord: e.target.value})}
              ></textarea>
            </div>

            {/* Kotak Tips / Bantuan */}
            <div className="bg-stone-950 border border-stone-800 rounded-xl p-5 flex items-start gap-4">
              <div className="bg-stone-800 p-2 rounded-lg text-emerald-500 mt-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-bold text-sm mb-1">Tips Menulis Chord</h4>
                <p className="text-stone-400 text-sm leading-relaxed">
                  Pastikan kamu mengapit setiap chord dengan kurung siku <code className="bg-stone-800 text-emerald-400 px-1.5 py-0.5 rounded text-xs font-mono">[]</code> tepat di depan liriknya agar diagram gitar bisa mendeteksinya dengan benar. Kolom ini menggunakan <span className="text-stone-300">font mono</span> agar spasinya mudah diatur.
                </p>
              </div>
            </div>

            {/* Tombol Simpan dengan Animasi Loading */}
            <div className="pt-4">
              <button 
                type="submit" 
                disabled={isLoading}
                className={`w-full py-4 rounded-xl font-bold tracking-wide text-white transition-all flex justify-center items-center gap-2 ${
                  isLoading 
                  ? 'bg-stone-800 cursor-not-allowed text-stone-500' 
                  : 'bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-900/40'
                }`}
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-emerald-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Menyimpan ke Database...
                  </>
                ) : (
                  'Simpan Lagu'
                )}
              </button>
            </div>
            
          </form>
        </div>
      </div>
    </div>
  );
}