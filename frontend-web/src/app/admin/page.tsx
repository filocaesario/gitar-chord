'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const router = useRouter();
  const [songs, setSongs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSongs = () => {
    fetch('http://localhost:8000/api/songs')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setSongs(data.data);
        setIsLoading(false);
      });
  };

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (!token) {
      router.push('/admin/login');
    } else {
      fetchSongs();
    }
  }, [router]);

  const handleDelete = async (id: number) => {
    if (confirm('Yakin ingin menghapus lagu ini secara permanen?')) {
      try {
        const res = await fetch(`http://localhost:8000/api/songs/${id}`, { method: 'DELETE' });
        const data = await res.json();
        if (data.success) {
          alert('Lagu berhasil dihapus!');
          fetchSongs();
        }
      } catch (error) {
        console.error("Gagal menghapus:", error);
      }
    }
  };

  // FUNGSI LOGOUT BARU
  const handleLogout = () => {
    if (confirm('Apakah Anda yakin ingin keluar dari Admin Panel?')) {
      // 1. Hapus kunci token dari memori Browser
      localStorage.removeItem('admin_token');
      // 2. Tendang kembali ke halaman utama (Web User)
      router.push('/');
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 font-sans p-6 md:p-12 selection:bg-emerald-500 selection:text-white">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Admin */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10 gap-6 border-b border-stone-800 pb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-2">
              Dashboard <span className="text-emerald-500">Admin</span>
            </h1>
            <p className="text-stone-400 font-medium">Kelola database katalog chord Anda.</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/" className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-stone-300 font-bold rounded-xl text-sm transition-all border border-stone-700">
              🌍 Web User
            </Link>
            <Link href="/admin/requests" className="px-4 py-2 bg-indigo-950/40 hover:bg-indigo-900/60 text-indigo-400 border border-indigo-900/50 font-bold rounded-xl text-sm transition-all">
              📥 Request
            </Link>
            <Link href="/admin/tambah" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-emerald-900/50">
              + Tambah Lagu
            </Link>
            
            {/* TOMBOL LOGOUT BARU */}
            <button 
              onClick={handleLogout}
              className="px-4 py-2 bg-red-950/30 hover:bg-red-900/50 text-red-400 font-bold rounded-xl text-sm transition-all border border-red-900/50 flex items-center gap-2 ml-auto lg:ml-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
              Keluar
            </button>
          </div>
        </div>

        {/* Tabel Data Lagu */}
        <div className="bg-stone-900 rounded-2xl border border-stone-800 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-stone-300">
              <thead className="bg-stone-950 border-b border-stone-800 text-stone-400 text-sm">
                <tr>
                  <th className="px-6 py-4 font-bold">Judul Lagu</th>
                  <th className="px-6 py-4 font-bold">Artis / Band</th>
                  <th className="px-6 py-4 font-bold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800">
                {isLoading ? (
                  <tr><td colSpan={3} className="text-center py-10 text-emerald-500 animate-pulse">Memuat data...</td></tr>
                ) : songs.map((song) => (
                  <tr key={song.id} className="hover:bg-stone-800/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-white">{song.title}</td>
                    <td className="px-6 py-4 text-stone-400">{song.artist}</td>
                    <td className="px-6 py-4 flex justify-end gap-3">
                      <Link href={`/song/${song.id}`} className="px-3 py-1 bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-bold rounded-lg transition-colors">Lihat</Link>
                      <Link href={`/admin/edit/${song.id}`} className="px-3 py-1 bg-emerald-950/40 hover:bg-emerald-900/60 text-emerald-400 text-xs font-bold rounded-lg transition-colors">Edit</Link>
                      <button onClick={() => handleDelete(song.id)} className="px-3 py-1 bg-red-950/40 hover:bg-red-900/60 text-red-400 text-xs font-bold rounded-lg transition-colors">Hapus</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}