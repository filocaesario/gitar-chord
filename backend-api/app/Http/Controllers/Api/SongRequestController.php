<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SongRequest;
use Illuminate\Http\Request;

class SongRequestController extends Controller
{
    // Admin melihat semua request
    public function index()
    {
        $requests = SongRequest::orderBy('created_at', 'desc')->get();
        return response()->json(['success' => true, 'data' => $requests]);
    }

    // User mengirim request baru
  public function store(Request $request)
       {
           $request->validate(['title' => 'required', 'artist' => 'required']);
           $songRequest = SongRequest::create([
               'title' => $request->title,
               'artist' => $request->artist,
               'description' => $request->description // <-- Tambahan
           ]);
           return response()->json(['success' => true, 'message' => 'Request berhasil dikirim!']);
       }
    // Admin menghapus request (misal jika sudah ditambahkan ke katalog)
    public function destroy($id)
    {
        $songRequest = SongRequest::find($id);
        if ($songRequest) {
            $songRequest->delete();
        }
        return response()->json(['success' => true, 'message' => 'Request dihapus/diselesaikan.']);
    }
}
