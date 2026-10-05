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
        // product_value_specifications
        Schema::create('product_value_specifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('pkey_id')->constrained('product_key_specifications')->onDelete('cascade');
            $table->foreignId('product_id')->constrained('products')->onDelete('cascade');
            $table->text('name_uz');
            $table->text('name_ru')->nullable();
            $table->foreignId('um_id')->nullable()->constrained('unit_measurements')->onDelete('set null'); // O'lchov birligi
            $table->tinyInteger('status')->default(1);
            $table->integer('sort')->default(0);
            $table->timestamp('created_time')->useCurrent();
            $table->timestamp('updated_time')->useCurrent()->useCurrentOnUpdate();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('product_value_specifications');
    }
};
