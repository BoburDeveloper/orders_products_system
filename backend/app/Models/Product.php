<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    const CREATED_AT = CREATED_TIME;
    const UPDATED_AT = UPDATED_TIME;

    protected $fillable = [
            'name_uz',
            'name_ru',
            'uid',
            'price',
            'type_currency_id',
            'firm_id',
            'model_name_uz',
            'model_name_ru',
            'description_uz',
            'description_ru',
            'category_id',
            'type_product_id',
            'type_discount_id',
            'type_delivery_id',
            'type_payment_id',
            'sort',
    ];

    public function type_currency() {
        return $this->belongsTo(Currency::class, 'type_currency_id');
    }

    public function firm() {
        return $this->belongsTo(Firm::class);
    }

    public function category() {
        return $this->belongsTo(Category::class);
    }

    public function type_product() {
        return $this->belongsTo(TypesProduct::class, 'type_product_id');
    }

    public function type_discount() {
        return $this->belongsTo(Discount::class, 'type_discount_id');
    }
    public function type_delivery() {
        return $this->belongsTo(TypesDelivery::class, 'type_delivery_id');
    }
    public function type_payment() {
        return $this->belongsTo(TypesPayment::class, 'type_payment_id');
    }

    public function mainImage() {
        return $this->hasOne(File::class, 'table_id', 'id')
            ->where(['table_name'=>PRODUCTS])
            ->oldest('id');
    }

}
