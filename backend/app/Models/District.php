<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class District extends Model
{
    const CREATED_AT = CREATED_TIME;
    const UPDATED_AT = UPDATED_TIME;

    protected $fillable = [
        'name_uz',
        'name_ru',
        'soato',
        'region_id',
    ];
}
