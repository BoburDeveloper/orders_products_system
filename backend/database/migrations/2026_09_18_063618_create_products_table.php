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
        // products
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name_uz');
            $table->string('name_ru')->nullable();
            $table->string('uid')->unique(); // shtrix kod yoki SKU
            $table->tinyInteger('status')->default(1);
            $table->decimal('price', 15, 2);
            $table->foreignId('type_currency_id')->constrained('currencies');
            $table->foreignId('firm_id')->constrained('firms');
            $table->string('model_name_uz')->nullable();
            $table->string('model_name_ru')->nullable();
            $table->text('description_uz')->nullable();
            $table->text('description_ru')->nullable();
            $table->foreignId('category_id')->constrained('categories');
            $table->foreignId('type_product_id')->constrained('types_products');
            $table->foreignId('type_discount_id')->nullable()->constrained('discounts');
            $table->foreignId('type_delivery_id')->nullable()->constrained('types_delivery');
            $table->foreignId('type_payment_id')->nullable()->constrained('types_payment');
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
        Schema::dropIfExists('products');
    }
};
