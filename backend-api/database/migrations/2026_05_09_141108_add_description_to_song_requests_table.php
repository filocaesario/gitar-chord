<?php
   use Illuminate\Database\Migrations\Migration;
   use Illuminate\Database\Schema\Blueprint;
   use Illuminate\Support\Facades\Schema;

   return new class extends Migration
   {
       public function up(): void
       {
           Schema::table('song_requests', function (Blueprint $table) {
               // Menambahkan kolom description (boleh kosong / nullable)
               $table->text('description')->nullable()->after('artist');
           });
       }

       public function down(): void
       {
           Schema::table('song_requests', function (Blueprint $table) {
               $table->dropColumn('description');
           });
       }
   };
