'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

// --- LOGIKA NADA & TRANSPOSE ---
const scale = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const flatToSharp: Record<string, string> = { 'Bb': 'A#', 'Eb': 'D#', 'Ab': 'G#', 'Db': 'C#', 'Gb': 'F#' };

// --- KAMUS POSISI JARI ---
const openFingerings: Record<string, string> = {
  'C': 'x 3 2 0 1 0', 'Cmaj7': 'x 3 2 0 0 0', 'C7': 'x 3 2 3 1 0', 'Cadd9': 'x 3 2 0 3 0',
  'D': 'x x 0 2 3 2', 'Dm': 'x x 0 2 3 1', 'Dmaj7': 'x x 0 2 2 2', 'D7': 'x x 0 2 1 2', 'Dm7': 'x x 0 2 1 1', 'Dsus4': 'x x 0 2 3 3',
  'E': '0 2 2 1 0 0', 'Em': '0 2 2 0 0 0', 'E7': '0 2 0 1 0 0', 'Em7': '0 2 2 0 3 0', 'Esus4': '0 2 2 2 0 0',
  'F': 'x x 3 2 1 1', 'Fmaj7': 'x x 3 2 1 0',
  'G': '3 2 0 0 0 3', 'Gmaj7': '3 2 0 0 0 2', 'G7': '3 2 0 0 0 1', 'G/B': 'x 2 0 0 3 3',
  'A': 'x 0 2 2 2 0', 'Am': 'x 0 2 2 1 0', 'A7': 'x 0 2 0 2 0', 'Am7': 'x 0 2 0 1 0', 'Asus4': 'x 0 2 2 3 0', 'Amaj7': 'x 0 2 1 2 0',
  'B': 'x 2 4 4 4 2', 'Bm': 'x 2 4 4 3 2', 'Bm7': 'x 2 4 2 3 2',
  'Bb': 'x 1 3 3 3 1', 'A#': 'x 1 3 3 3 1'
};

const barreFingerings: Record<string, string> = {
  'C': '8 10 10 9 8 8', 'C#': 'x 4 6 6 6 4', 'D': '10 12 12 11 10 10', 'D#': 'x 6 8 8 8 6',
  'E': 'x 7 9 9 9 7', 'F': '1 3 3 2 1 1', 'F#': '2 4 4 3 2 2', 'G': '3 5 5 4 3 3',
  'G#': '4 6 6 5 4 4', 'A': '5 7 7 6 5 5', 'A#': '6 8 8 7 6 6', 'B': '7 9 9 8 7 7',
  'Cm': 'x 3 5 5 4 3', 'C#m': 'x 4 6 6 5 4', 'Dm': 'x 5 7 7 6 5', 'D#m': 'x 6 8 8 7 6',
  'Em': 'x 7 9 9 8 7', 'Fm': '1 3 3 1 1 1', 'F#m': '2 4 4 2 2 2', 'Gm': '3 5 5 3 3 3',
  'G#m': '4 6 6 4 4 4', 'Am': '5 7 7 5 5 5', 'A#m': '6 8 8 6 6 6', 'Bm': '7 9 9 7 7 7',
  'Bb': '6 8 8 7 6 6', 'Bbm': '6 8 8 6 6 6', 'Eb': 'x 6 8 8 8 6', 'Ebm': 'x 6 8 8 7 6',
  'Ab': '4 6 6 5 4 4', 'Abm': '4 6 6 4 4 4', 'Db': 'x 4 6 6 6 4', 'Dbm': 'x 4 6 6 5 4',
};

const fontSettings = [
  { text: 'text-sm', chordSize: 'text-sm' },
  { text: 'text-base', chordSize: 'text-base' },
  { text: 'text-lg', chordSize: 'text-lg' },
  { text: 'text-xl', chordSize: 'text-xl' },
  { text: 'text-2xl', chordSize: 'text-2xl' },
];

export default function SongDetail() {
  const params = useParams();
  const router = useRouter();
  
  const [song, setSong] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // STATE BARU: Ditambahkan mode 'mudah'
  const [mode, setMode] = useState<'dasar' | 'mudah' | 'gantung' | 'power'>('dasar');
  
  const [transpose, setTranspose] = useState(0);
  const [showChords, setShowChords] = useState(true);
  const [fontLevel, setFontLevel] = useState(2); 
  const [scrollSpeed, setScrollSpeed] = useState(0);

  useEffect(() => {
    fetch(`http://localhost:8000/api/songs/${params.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setSong(data.data);
        setIsLoading(false);
      });
  }, [params.id]);

  useEffect(() => {
    if (scrollSpeed === 0) return;
    const speeds = [0, 60, 45, 30, 15, 8]; 
    const interval = setInterval(() => {
      if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 2) {
        setScrollSpeed(0);
      } else {
        window.scrollBy({ top: 1, behavior: 'auto' });
      }
    }, speeds[scrollSpeed]);
    return () => clearInterval(interval);
  }, [scrollSpeed]);

  const transposeChordName = (chord: string, steps: number) => {
    if (steps === 0) return chord;
    const match = chord.match(/^([A-G][#b]?)(.*)$/);
    if (!match) return chord;
    let root = match[1];
    let quality = match[2];
    if (flatToSharp[root]) root = flatToSharp[root];
    const currentIndex = scale.indexOf(root);
    if (currentIndex === -1) return chord;
    let newIndex = (currentIndex + steps) % 12;
    if (newIndex < 0) newIndex += 12;
    return scale[newIndex] + quality;
  };

  const renderChordDiagram = (chordName: string, fingering: string) => {
    if (!fingering || fingering === '???') return null;
    const frets = fingering.split(' ');
    const pressedFrets = frets.filter(f => f !== 'x' && f !== '0').map(f => parseInt(f));
    let startingFret = 1;
    if (pressedFrets.length > 0) {
      const maxF = Math.max(...pressedFrets);
      const minF = Math.min(...pressedFrets);
      if (maxF > 4) startingFret = minF;
    }
    const stringX = [15, 31, 47, 63, 79, 95];
    const fretY = [25, 49, 73, 97, 121];
    return (
      <div className="flex flex-col items-center bg-stone-900 rounded-2xl p-4 shadow-[0_15px_40px_rgba(0,0,0,0.8)] border border-stone-700">
        <div className="relative">
          {startingFret > 1 && <span className="absolute -left-8 top-5 text-stone-400 text-xs font-bold">{startingFret}fr</span>}
          <svg width="110" height="135" className="bg-stone-900">
            <line x1="15" y1="25" x2="95" y2="25" stroke={startingFret === 1 ? "#fff" : "#555"} strokeWidth={startingFret === 1 ? "6" : "2"} strokeLinecap="square" />
            {fretY.slice(1).map(y => <line key={y} x1="15" y1={y} x2="95" y2={y} stroke="#555" strokeWidth="2" />)}
            {stringX.map((x, idx) => <line key={x} x1={x} y1="25" x2={x} y2="121" stroke="#ccc" strokeWidth={2.5 - (idx * 0.3)} />)}
            {frets.map((val, i) => {
              const x = stringX[i];
              if (val === 'x') return <text key={i} x={x} y="15" fontSize="14" fontWeight="bold" textAnchor="middle" fill="#ef4444">x</text>;
              if (val === '0') return <circle key={i} cx={x} cy="12" r="4" fill="none" stroke="#10b981" strokeWidth="2" />;
              const relativeFret = parseInt(val) - startingFret + 1;
              if (relativeFret > 4 || relativeFret < 1) return null;
              const y = 25 + (relativeFret - 1) * 24 + 12;
              return <circle key={i} cx={x} cy={y} r="8" fill="#10b981" />;
            })}
          </svg>
        </div>
        <span className="text-white font-extrabold text-sm mt-3 tracking-widest">{chordName}</span>
      </div>
    );
  };

  const renderLine = (line: string, lineIndex: number) => {
    if (!line.trim()) return <div key={lineIndex} className="h-6"></div>;
    const activeFont = fontSettings[fontLevel];
    const isSection = /^(intro|musik|reff|chorus|verse|outro|==original chord==|int)/i.test(line.trim());
    const parts = line.split(/(\[[A-Za-z0-9#b\/\+\-]+\])/g);
    const groups = [];
    
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (part.startsWith('[') && part.endsWith(']')) {
        const chord = part.slice(1, -1);
        const nextPart = parts[i + 1];
        let text = '';
        if (nextPart && !nextPart.startsWith('[')) {
          text = nextPart;
          i++; 
        }
        groups.push({ chord, text });
      } else if (part !== '') {
        groups.push({ chord: null, text: part });
      }
    }

    return (
      <div key={lineIndex} className={`flex flex-wrap items-end ${isSection ? 'mt-6 mb-2 md:mt-8' : 'mt-2'} ${activeFont.text}`}>
        {groups.map((g, idx) => {
          let displayChord = g.chord || '';
          let fingering = '???';

          if (g.chord && showChords) {
            displayChord = transposeChordName(g.chord, transpose);
            if (mode === 'mudah') {
              displayChord = displayChord.split('/')[0];
              displayChord = displayChord.replace(/(maj|sus|add|dim|aug|\d)/gi, '');
            }
            if (mode === 'power') {
              const rootMatch = displayChord.match(/^([A-G][#b]?)/);
              if (rootMatch) {
                displayChord = rootMatch[1] + '5';
                const rootSharp = flatToSharp[rootMatch[1]] || rootMatch[1];
                const rootToFret6: Record<string, string> = { 'E': '0 2 2 x x x', 'F': '1 3 3 x x x', 'F#': '2 4 4 x x x', 'G': '3 5 5 x x x', 'G#': '4 6 6 x x x', 'A': '5 7 7 x x x' };
                const rootToFret5: Record<string, string> = { 'A#': 'x 1 3 3 x x', 'B': 'x 2 4 4 x x', 'C': 'x 3 5 5 x x', 'C#': 'x 4 6 6 x x', 'D': 'x 5 7 7 x x', 'D#': 'x 6 8 8 x x' };
                fingering = rootToFret6[rootSharp] || rootToFret5[rootSharp] || '???';
              }
            } else {
              let primaryDict = mode === 'gantung' ? barreFingerings : openFingerings;
              let secondaryDict = mode === 'gantung' ? openFingerings : barreFingerings;
              fingering = primaryDict[displayChord] || secondaryDict[displayChord];

              if (!fingering) {
                const fallbackMatch = displayChord.match(/^([A-G][#b]?)(m?)/);
                if (fallbackMatch) {
                  const baseChord = fallbackMatch[1] + fallbackMatch[2]; 
                  fingering = primaryDict[baseChord] || secondaryDict[baseChord] || '???';
                }
              }
            }
          }

          return (
            // PERBAIKAN MOBILE: Tambahkan tabIndex={0} dan outline-none agar bisa di-TAP!
            <div key={idx} className="flex flex-col justify-end relative group outline-none" tabIndex={0}>
              {g.chord && showChords && (
                <span className={`font-bold text-emerald-500 cursor-pointer hover:text-emerald-400 ${activeFont.chordSize} mb-0.5`}>
                  {displayChord}
                  {/* PERBAIKAN MOBILE: Tambahkan group-focus:flex agar muncul saat di-TAP di HP */}
                  {fingering !== '???' && (
                     <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:flex group-focus:flex z-50">
                        {renderChordDiagram(displayChord, fingering)}
                     </div>
                  )}
                </span>
              )}
              {g.text && (
                <span className={`${isSection ? 'font-bold text-cyan-400 tracking-wider' : 'text-stone-200'} whitespace-pre`}>
                  {g.text}
                </span>
              )}
              {g.chord && !g.text && (
                <span className="whitespace-pre"> </span>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const handleDelete = async () => {
    if (confirm('Yakin ingin menghapus lagu ini secara permanen?')) {
      try {
        const res = await fetch(`http://localhost:8000/api/songs/${params.id}`, { method: 'DELETE' });
        const data = await res.json();
        if (data.success) {
          alert('Lagu berhasil dihapus!');
          router.push('/');
        }
      } catch (error) {
        console.error("Gagal menghapus:", error);
      }
    }
  };

  if (isLoading) return <div className="min-h-screen bg-stone-950 flex items-center justify-center font-mono text-emerald-500 animate-pulse">Memuat data...</div>;
  if (!song) return <div className="min-h-screen bg-stone-950 flex flex-col items-center justify-center font-mono text-white"><p>Lagu tidak ditemukan.</p></div>;

  const formattedLyrics = song.lyric_chord.replace(/\\n/g, '\n');

  return (
    <div className="min-h-screen bg-stone-950 font-mono p-4 md:p-12 overflow-x-hidden selection:bg-emerald-500 selection:text-white pb-40">
      <div className="max-w-3xl mx-auto relative">
        <div className="mb-8 border-b border-stone-800 pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <Link href="/" className="inline-block mb-4 text-stone-500 hover:text-emerald-400 transition-colors font-medium text-sm">
              [← KEMBALI KE KATALOG]
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{song.title}</h1>
            <p className="text-emerald-600 font-medium tracking-widest uppercase">{song.artist}</p>
          </div>
          
          <div className="flex gap-3 mt-4 md:mt-0">
            <Link href={`/admin/edit/${song.id}`} className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-lg text-sm font-bold transition-colors border border-stone-700 flex items-center gap-2">✎ Edit</Link>
            <button onClick={handleDelete} className="px-4 py-2 bg-red-950/30 hover:bg-red-900/50 text-red-400 rounded-lg text-sm font-bold transition-colors border border-red-900/50 flex items-center gap-2">🗑 Hapus</button>
          </div>
        </div>
        
        {/* Panel Mode Visual & Transpose */}
        {showChords && (
          <div className="mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-stone-900/50 p-4 rounded-2xl border border-stone-800">
            <div className="flex flex-wrap gap-2">
              <button className={`px-4 py-2 rounded-full text-xs font-bold tracking-widest transition-all border-2 ${mode === 'dasar' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' : 'border-stone-800 text-stone-500 hover:border-stone-600'}`} onClick={() => setMode('dasar')}>ORIGINAL</button>
              
              {/* TOMBOL MUDAH */}
              <button className={`px-4 py-2 rounded-full text-xs font-bold tracking-widest transition-all border-2 ${mode === 'mudah' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' : 'border-stone-800 text-stone-500 hover:border-stone-600'}`} onClick={() => setMode('mudah')}>MUDAH</button>
              
              <button className={`px-4 py-2 rounded-full text-xs font-bold tracking-widest transition-all border-2 ${mode === 'gantung' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' : 'border-stone-800 text-stone-500 hover:border-stone-600'}`} onClick={() => setMode('gantung')}>GANTUNG</button>
              <button className={`px-4 py-2 rounded-full text-xs font-bold tracking-widest transition-all border-2 ${mode === 'power' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' : 'border-stone-800 text-stone-500 hover:border-stone-600'}`} onClick={() => setMode('power')}>POWER</button>
            </div>
            
            <div className="flex items-center gap-4 bg-stone-900 border border-stone-800 rounded-full px-4 py-2 shadow-inner">
              <span className="text-stone-400 font-bold text-xs tracking-widest">TRANSPOSE:</span>
              <div className="flex items-center">
                <button onClick={() => setTranspose(t => t - 1)} className="text-emerald-500 hover:text-white px-3 py-1 font-bold text-lg">-</button>
                <span className="text-white font-bold w-8 text-center">{transpose > 0 ? `+${transpose}` : transpose}</span>
                <button onClick={() => setTranspose(t => t + 1)} className="text-emerald-500 hover:text-white px-3 py-1 font-bold text-lg">+</button>
              </div>
            </div>
          </div>
        )}

        <div className="font-medium tracking-wide">
          {formattedLyrics.split('\n').map((line: string, index: number) => renderLine(line, index))}
        </div>
      </div>

      {/* FLOATING CONTROL BAR */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-stone-900/95 backdrop-blur-md border border-stone-700 px-6 py-3.5 rounded-full flex items-center justify-between gap-4 shadow-[0_15px_50px_rgba(0,0,0,0.9)] z-50 w-[95%] max-w-2xl overflow-x-auto no-scrollbar font-sans">
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-stone-400 text-xs font-bold tracking-widest uppercase">Chord</span>
          <button onClick={() => setShowChords(!showChords)} className={`w-12 h-6 rounded-full relative transition-colors ${showChords ? 'bg-emerald-500' : 'bg-stone-700'}`}>
            <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${showChords ? 'left-7' : 'left-1'}`}></div>
          </button>
        </div>
        <div className="w-px h-6 bg-stone-700 shrink-0 mx-1"></div>
        <div className="flex items-center gap-3 shrink-0">
          <button onClick={() => setFontLevel(Math.max(0, fontLevel - 1))} className={`text-lg font-bold w-8 h-8 rounded-full ${fontLevel === 0 ? 'text-stone-700' : 'text-stone-300 hover:bg-stone-800'}`}>A-</button>
          <span className="text-emerald-500 text-sm font-black w-4 text-center">{fontLevel + 1}</span>
          <button onClick={() => setFontLevel(Math.min(4, fontLevel + 1))} className={`text-lg font-bold w-8 h-8 rounded-full ${fontLevel === 4 ? 'text-stone-700' : 'text-stone-300 hover:bg-stone-800'}`}>A+</button>
        </div>
        <div className="w-px h-6 bg-stone-700 shrink-0 mx-1"></div>
        <div className="flex items-center gap-2 shrink-0">
          <button onClick={() => setScrollSpeed(Math.max(0, scrollSpeed - 1))} className="text-stone-300 hover:bg-stone-800 w-8 h-8 rounded-full flex justify-center items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button onClick={() => setScrollSpeed(scrollSpeed === 0 ? 1 : 0)} className={`w-16 py-1.5 rounded-full text-xs font-black tracking-widest ${scrollSpeed > 0 ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/40' : 'bg-stone-800 text-stone-400'}`}>
            {scrollSpeed === 0 ? 'PLAY' : `LVL ${scrollSpeed}`}
          </button>
          <button onClick={() => setScrollSpeed(Math.min(5, scrollSpeed + 1))} className="text-stone-300 hover:bg-stone-800 w-8 h-8 rounded-full flex justify-center items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}