<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TypesDelivery extends Model
{
    const CREATED_AT = CREATED_TIME;
    const UPDATED_AT = UPDATED_TIME;

    protected $fillable = [
        'name_uz',
        'name_ru',
        'status',
        'sort',
    ];

    protected $table = 'types_delivery';
}
