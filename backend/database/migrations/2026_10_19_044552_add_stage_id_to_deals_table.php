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
        Schema::table('deals', function (Blueprint $table) {
            $table->foreignId('stage_id')->nullable()->constrained('stages')->onDelete('restrict');
        });

        \Illuminate\Support\Facades\DB::table('deals')->update(['stage_id'=>1]);

        Schema::table('deals', function (Blueprint $table) {
            $table->unsignedInteger('stage_id')->nullable(false)->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('deals', function (Blueprint $table) {
            $table->dropForeign('stage_id');
            $table->dropColumn('stage_id');
        });
    }
};
