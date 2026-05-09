<?php
   namespace App\Http\Controllers\Api;

   use App\Http\Controllers\Controller;
   use App\Models\User;
   use Illuminate\Http\Request;
   use Illuminate\Support\Facades\Hash;

   class AuthController extends Controller
   {
       public function login(Request $request)
       {
           // Validasi input
           $request->validate([
               'email' => 'required|email',
               'password' => 'required'
           ]);

           // Cari user berdasarkan email
           $user = User::where('email', $request->email)->first();

           // Cek apakah user ada dan passwordnya cocok
           if ($user && Hash::check($request->password, $user->password)) {
               // Berhasil login (Untuk pemula, kita gunakan token sederhana dulu)
               return response()->json([
                   'success' => true,
                   'message' => 'Login Berhasil',
                   'token' => 'admin-secret-token-123' // Token otentikasi sederhana
               ]);
           }

           // Gagal login
           return response()->json([
               'success' => false,
               'message' => 'Email atau Password salah!'
           ], 401);
       }
   }
