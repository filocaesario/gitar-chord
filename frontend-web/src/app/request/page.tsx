'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function RequestLagu() {
  const [formData, setFormData] = useState({ title: '', artist: '', description: '' }); // <-- Tambah description
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch('http://localhost:8000/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setIsSuccess(true);
        setFormData({ title: '', artist: '', description: '' }); // Kosongkan form
      }
    } catch (error) {
      alert('Terjadi kesalahan pada server.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 font-sans p-6 md:p-12 selection:bg-emerald-500 selection:text-white">
      <div className="max-w-2xl mx-auto relative">
        <Link href="/" className="inline-flex items-center text-stone-400 hover:text-emerald-400 font-medium text-sm mb-8">
          ← Kembali ke Katalog
        </Link>

        <div className="bg-stone-900 rounded-3xl shadow-2xl border border-stone-800 p-8 md:p-12">
          <div className="mb-10 border-b border-stone-800 pb-8">
            <h1 className="text-3xl font-black text-white mb-2">Request Lagu</h1>
            <p className="text-stone-400">Chord lagu favoritmu belum ada? Kasih tahu kami di sini!</p>
          </div>

          {isSuccess ? (
            <div className="bg-emerald-900/30 border border-emerald-500/50 rounded-xl p-6 text-center">
              <h3 className="text-emerald-400 font-bold text-xl mb-2">Terima Kasih! 🎉</h3>
              <p className="text-stone-300 mb-6">Request kamu sudah masuk ke daftar antrean admin.</p>
              <button onClick={() => setIsSuccess(false)} className="px-6 py-2 bg-stone-800 hover:bg-stone-700 text-white rounded-lg text-sm font-bold transition-colors">
                Kirim Request Lain
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-stone-300 mb-2">Judul Lagu</label>
                  <input 
                    type="text" required
                    className="w-full px-5 py-4 bg-stone-950 rounded-xl border border-stone-800 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                    value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-300 mb-2">Nama Artis / Band</label>
                  <input 
                    type="text" required
                    className="w-full px-5 py-4 bg-stone-950 rounded-xl border border-stone-800 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                    value={formData.artist} onChange={(e) => setFormData({...formData, artist: e.target.value})}
                  />
                </div>
              </div>
              
              
              <div>
                <label className="block text-sm font-bold text-stone-300 mb-2">Pesan Tambahan (Opsional)</label>
                <textarea 
                  rows={4}
                  placeholder="Misal: Tolong buatkan versi kunci dasar yang gampang dimainkan ya..."
                  className="w-full px-5 py-4 bg-stone-950 rounded-xl border border-stone-800 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                  value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}
                ></textarea>
              </div>

              <button type="submit" disabled={isLoading} className={`w-full py-4 rounded-xl font-bold text-white transition-all ${isLoading ? 'bg-stone-800' : 'bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-900/40'}`}>
                {isLoading ? 'Mengirim...' : 'Kirim Request'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}