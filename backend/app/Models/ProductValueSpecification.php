<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProductValueSpecification extends Model
{
    const CREATED_AT = CREATED_TIME;
    const UPDATED_AT = UPDATED_TIME;

    protected $fillable = [
        'name_uz',
        'name_ru',
        'pkey_id',
        'product_id',
        'um_id',
        'status',
        'sort',
    ];

    public function pkey() {
        return $this->belongsTo(ProductKeySpecification::class);
    }

    public function product() {
        return $this->belongsTo(Product::class);
    }

    public function um() {
        return $this->belongsTo(UnitMeasurement::class);
    }

}
