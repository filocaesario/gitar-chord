'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminLogin() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('http://localhost:8000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success) {
        // Simpan "Kunci Masuk" (Token) ke dalam memori Browser (Local Storage)
        localStorage.setItem('admin_token', data.token);
        router.push('/admin'); // Arahkan ke Dashboard
      } else {
        setErrorMsg(data.message);
      }
    } catch (error) {
      setErrorMsg('Gagal terhubung ke server.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 flex items-center justify-center p-6 selection:bg-emerald-500 selection:text-white">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md relative">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block text-stone-500 hover:text-emerald-400 mb-6 text-sm font-medium transition-colors">
            ← Kembali ke Web
          </Link>
          <h1 className="text-4xl font-black text-white tracking-tight mb-2">Admin <span className="text-emerald-500">Panel</span></h1>
          <p className="text-stone-400 font-medium">Silakan masuk untuk mengelola katalog.</p>
        </div>

        <div className="bg-stone-900 rounded-3xl shadow-2xl border border-stone-800 p-8">
          {errorMsg && (
            <div className="mb-6 p-4 bg-red-950/50 border border-red-900/50 rounded-xl text-red-400 text-sm font-bold text-center">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-stone-300 mb-2">Email</label>
              <input 
                type="email" required
                className="w-full px-5 py-4 bg-stone-950 rounded-xl border border-stone-800 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                placeholder="admin@gmail.com"
                value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-stone-300 mb-2">Password</label>
              <input 
                type="password" required
                className="w-full px-5 py-4 bg-stone-950 rounded-xl border border-stone-800 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                placeholder="••••••••"
                value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
            
            <button type="submit" disabled={isLoading} className={`w-full py-4 mt-4 rounded-xl font-bold text-white transition-all ${isLoading ? 'bg-stone-800' : 'bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-900/40'}`}>
              {isLoading ? 'Memeriksa...' : 'Masuk'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}