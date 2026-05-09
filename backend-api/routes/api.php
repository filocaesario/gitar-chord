<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\SongController;
use App\Http\Controllers\Api\SongRequestController;
use App\Http\Controllers\Api\AuthController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Endpoint untuk mengambil semua lagu
Route::get('/songs', [SongController::class, 'index']);

// Endpoint untuk mengambil satu lagu spesifik
Route::get('/songs/{id}', [SongController::class, 'show']);

// Endpoint untuk menyimpan lagu baru (POST)
Route::post('/songs', [SongController::class, 'store']);

// Endpoint untuk Update (PUT) dan Hapus (DELETE)
Route::put('/songs/{id}', [SongController::class, 'update']);
Route::delete('/songs/{id}', [SongController::class, 'destroy']);

// Endpoint untuk Request Lagu
Route::get('/requests', [SongRequestController::class, 'index']);
Route::post('/requests', [SongRequestController::class, 'store']);
Route::delete('/requests/{id}', [SongRequestController::class, 'destroy']);

Route::post('/login', [AuthController::class, 'login']);
