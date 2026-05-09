<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Song;
use Illuminate\Http\Request;

class SongController extends Controller
{
    public function index()
    {
        $songs = Song::orderBy('title', 'asc')->get();
        return response()->json([
            'success' => true,
            'data' => $songs
        ]);
    }

    public function show($id)
    {
        $song = Song::find($id);

        if (!$song) {
            return response()->json(['success' => false, 'message' => 'Lagu tidak ditemukan'], 404);
        }

        return response()->json(['success' => true, 'data' => $song]);
    }

    // --- TAMBAHKAN FUNGSI INI ---
    public function store(Request $request)
    {
        // Validasi data yang dikirim dari Next.js
        $request->validate([
            'title' => 'required',
            'artist' => 'required',
            'lyric_chord' => 'required'
        ]);

        // Simpan ke database
        $song = Song::create([
            'title' => $request->title,
            'artist' => $request->artist,
            'lyric_chord' => $request->lyric_chord
        ]);

        // Kembalikan respon sukses
        return response()->json([
            'success' => true,
            'message' => 'Lagu berhasil ditambahkan!',
            'data' => $song
        ], 201);
    }
    // --- FUNGSI UPDATE ---
    public function update(Request $request, $id)
    {
        $song = Song::find($id);

        if (!$song) {
            return response()->json(['success' => false, 'message' => 'Lagu tidak ditemukan'], 404);
        }

        $request->validate([
            'title' => 'required',
            'artist' => 'required',
            'lyric_chord' => 'required'
        ]);

        $song->update([
            'title' => $request->title,
            'artist' => $request->artist,
            'lyric_chord' => $request->lyric_chord
        ]);

        return response()->json(['success' => true, 'message' => 'Lagu berhasil diupdate', 'data' => $song]);
    }
    // --- FUNGSI HAPUS ---
    public function destroy($id)
    {
        $song = Song::find($id);

        if (!$song) {
            return response()->json(['success' => false, 'message' => 'Lagu tidak ditemukan'], 404);
        }

        $song->delete();

        return response()->json(['success' => true, 'message' => 'Lagu berhasil dihapus']);
    }
}
