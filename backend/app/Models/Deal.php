<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Deal extends Model
{
    const CREATED_AT = CREATED_TIME;
    const UPDATED_AT = UPDATED_TIME;

    protected $fillable = [
        'customer_id',
        'price',
        'discount_id',
        'user_id',
        'status',
        'sort',
        'stage_id',
        'tag_id',
        'comment',
    ];

    public function customer() {
        return $this->belongsTo(Customer::class);
    }

    public function orders() {
        return $this->hasMany(Order::class, 'deal_id', 'id');
    }
}
