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
        // discounts
        Schema::create('discounts', function (Blueprint $table) {
            $table->id();
            $table->string('name_uz');
            $table->string('name_ru')->nullable();
            $table->decimal('value', 10, 2);
            $table->string('value_type'); // masalan: 'percent' yoki 'fixed'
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
        Schema::dropIfExists('discounts');
    }
};
