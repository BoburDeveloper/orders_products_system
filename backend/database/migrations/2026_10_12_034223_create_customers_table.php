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
        Schema::create('customers', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('phone')->unique();
            $table->string('username')->unique();
            $table->string('password');
            $table->tinyInteger('status')->default(1);
            $table->foreignId('district_id')->constrained('districts')->onDelete('cascade');
            $table->foreignId('region_id')->nullable()->constrained('regions')->onDelete('set null');
            $table->foreignId('platform_id')->nullable()->constrained('platform_types')->onDelete('set null');
            $table->string('address');
            $table->integer('sort')->default(0);
            $table->timestamp('created_time')->useCurrent();
            $table->timestamp('updated_time')->useCurrent()->useCurrentOnUpdate();
            $table->string('email')->unique();

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('customers');
    }
};
