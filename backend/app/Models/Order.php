<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    const CREATED_AT = CREATED_TIME;
    const UPDATED_AT = UPDATED_TIME;

    protected $fillable = [
        'product_id',
        'customer_id',
        'deal_id',
        'status',
        'sort',
    ];

    public function product() {
        return $this->belongsTo(Product::class);
    }
}
