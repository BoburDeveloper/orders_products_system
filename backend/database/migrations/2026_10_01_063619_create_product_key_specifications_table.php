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
        // product_key_specifications
        Schema::create('product_key_specifications', function (Blueprint $table) {
            $table->id();
            $table->string('name_uz');
            $table->string('name_ru')->nullable();
            $table->foreignId('key_type_id')->constrained('key_types')->onDelete('cascade'); // masalan: 'string', 'number', 'boolean'
            $table->foreignId('platform_id')->constrained('platform_types')->onDelete('cascade');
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
        Schema::dropIfExists('product_key_specifications');
    }
};
