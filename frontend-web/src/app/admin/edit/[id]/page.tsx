'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

export default function EditLagu() {
  const router = useRouter();
  const params = useParams();
  
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    lyric_chord: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    // 1. Cek Keamanan: Pastikan yang buka halaman ini sudah login
    const token = localStorage.getItem('admin_token');
    if (!token) {
      router.push('/admin/login');
      return;
    }

    // 2. Tarik data lagu yang akan diedit
    fetch(`http://localhost:8000/api/songs/${params.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setFormData({
            title: data.data.title,
            artist: data.data.artist,
            lyric_chord: data.data.lyric_chord.replace(/\\n/g, '\n')
          });
        }
        setIsFetching(false);
      })
      .catch((err) => {
        console.error("Gagal mengambil data:", err);
        setIsFetching(false);
      });
  }, [params.id, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch(`http://localhost:8000/api/songs/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        alert('Lagu berhasil diperbarui!');
        // PERBAIKAN 404: Arahkan kembali ke Dashboard Admin secara absolut
        router.push('/admin'); 
      } else {
        alert('Gagal memperbarui lagu.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Terjadi kesalahan pada server.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) return <div className="min-h-screen bg-stone-950 flex items-center justify-center font-mono text-emerald-500 animate-pulse">Menarik data lagu...</div>;

  return (
    <div className="min-h-screen bg-stone-950 font-sans p-6 md:p-12 selection:bg-emerald-500 selection:text-white">
      <div className="max-w-3xl mx-auto relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-emerald-500/10 blur-[100px] pointer-events-none"></div>

        {/* PERBAIKAN 404: Link tombol kembali juga diarahkan ke /admin */}
        <Link href="/admin" className="inline-flex items-center text-stone-400 hover:text-emerald-400 transition-colors font-medium text-sm mb-8 group">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Batal & Kembali ke Dashboard
        </Link>

        <div className="bg-stone-900 rounded-3xl shadow-2xl border border-stone-800 p-8 md:p-12 relative overflow-hidden">
          <div className="mb-10 border-b border-stone-800 pb-8">
            <h1 className="text-3xl md:text-4xl font-black text-white mb-3">Edit Lagu</h1>
            <p className="text-stone-400 font-medium text-lg">Perbaiki lirik atau chord jika ada yang salah.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-stone-300 mb-2">Judul Lagu</label>
                <input 
                  type="text" required
                  className="w-full px-5 py-4 bg-stone-950 rounded-xl border border-stone-800 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-300 mb-2">Nama Artis / Band</label>
                <input 
                  type="text" required
                  className="w-full px-5 py-4 bg-stone-950 rounded-xl border border-stone-800 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                  value={formData.artist}
                  onChange={(e) => setFormData({...formData, artist: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-stone-300 mb-2">Lirik & Chord</label>
              <textarea 
                required rows={15}
                className="w-full px-5 py-4 bg-stone-950 rounded-xl border border-stone-800 text-stone-200 focus:outline-none focus:border-emerald-500 transition-all font-mono text-sm leading-relaxed"
                value={formData.lyric_chord}
                onChange={(e) => setFormData({...formData, lyric_chord: e.target.value})}
              ></textarea>
            </div>

            <div className="pt-4">
              <button 
                type="submit" disabled={isLoading}
                className={`w-full py-4 rounded-xl font-bold tracking-wide text-white transition-all flex justify-center items-center gap-2 ${isLoading ? 'bg-stone-800 text-stone-500' : 'bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-900/40'}`}
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-emerald-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Menyimpan Perubahan...
                  </>
                ) : 'Simpan Perubahan'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}