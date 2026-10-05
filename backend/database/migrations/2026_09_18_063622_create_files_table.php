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
        // images (Polymorphic)
        Schema::create('files', function (Blueprint $table) {
            $table->id();
            $table->string('link');
            $table->string('table_name'); // masalan: 'products', 'categories'
            $table->unsignedBigInteger('table_id');
            $table->string('type');
            $table->tinyInteger('status')->default(1);
            $table->integer('sort')->default(0);
            $table->timestamp('created_time')->useCurrent();
            $table->timestamp('updated_time')->useCurrent()->useCurrentOnUpdate();

            // Indeks (qidiruv tezkor bo'lishi uchun)
            $table->index(['table_name', 'table_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('files');
    }
};
