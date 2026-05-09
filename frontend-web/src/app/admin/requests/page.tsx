'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AdminRequests() {
  const router = useRouter();
  const [requests, setRequests] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchRequests = () => {
    fetch('http://localhost:8000/api/requests')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setRequests(data.data);
        setIsLoading(false);
      });
  };

  useEffect(() => { 
    const token = localStorage.getItem('admin_token');
    if (!token) router.push('/admin/login');
    else fetchRequests(); 
  }, [router]);

  const handleResolve = async (id: number) => {
    if (confirm('Tandai request ini sudah selesai (hapus dari daftar)?')) {
      await fetch(`http://localhost:8000/api/requests/${id}`, { method: 'DELETE' });
      fetchRequests();
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 font-sans p-6 md:p-12 selection:bg-emerald-500 selection:text-white">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-10 border-b border-stone-800 pb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-white mb-2">Daftar <span className="text-emerald-500">Request</span></h1>
            <p className="text-stone-400 font-medium">Permintaan lagu dari pengunjung website.</p>
          </div>
          <Link href="/admin" className="px-5 py-2.5 bg-stone-800 hover:bg-stone-700 text-stone-300 font-semibold rounded-xl text-sm transition-all">
            ← Kembali ke Dashboard
          </Link>
        </div>

        <div className="bg-stone-900 rounded-2xl border border-stone-800 overflow-hidden">
          <table className="w-full text-left text-stone-300">
            <thead className="bg-stone-950 border-b border-stone-800 text-stone-400 text-sm">
              <tr>
                <th className="px-6 py-4 font-bold">Lagu & Artis</th>
                <th className="px-6 py-4 font-bold">Pesan Tambahan</th>
                <th className="px-6 py-4 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800">
              {isLoading ? (
                <tr><td colSpan={3} className="text-center py-10 animate-pulse text-emerald-500">Memuat data...</td></tr>
              ) : requests.length === 0 ? (
                <tr><td colSpan={3} className="text-center py-10 text-stone-500">Belum ada request lagu baru.</td></tr>
              ) : requests.map((req) => (
                <tr key={req.id} className="hover:bg-stone-800/50">
                  <td className="px-6 py-4">
                    <div className="font-bold text-white text-lg">{req.title}</div>
                    <div className="text-stone-400 text-sm">{req.artist}</div>
                  </td>
                  
                  <td className="px-6 py-4 text-stone-300 text-sm max-w-xs italic">
                    {req.description ? `"${req.description}"` : '-'}
                  </td>
                  <td className="px-6 py-4 flex justify-end">
                    <button onClick={() => handleResolve(req.id)} className="px-4 py-2 bg-emerald-900/30 hover:bg-emerald-800/50 text-emerald-400 text-xs font-bold rounded-lg border border-emerald-900/50 transition-colors flex items-center gap-2 mt-2">
                      ✓ Tandai Selesai
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}