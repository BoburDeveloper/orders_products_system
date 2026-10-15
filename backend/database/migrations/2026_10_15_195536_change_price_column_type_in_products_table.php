<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
// price ustunini float ga o'zgartirish
            $table->double('price')->change();

// Maslahat: Pul miqdorlari uchun odatda decimal() ishlatish xavfsizroq va aniqroq bo'ladi:
// $table->decimal('price', 15, 2)->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
// Orqaga qaytarganda yana integer qilib qo'yish
            $table->integer('price')->change();
        });
    }
};
