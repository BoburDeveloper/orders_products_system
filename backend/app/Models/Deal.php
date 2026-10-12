<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Deal extends Model
{
    const CREATED_AT = CREATED_TIME;
    const UPDATED_AT = UPDATED_TIME;

    protected $fillable = [
        'order_id',
        'price',
        'discount_id',
        'user_id',
        'status',
        'sort'
    ];
}
