<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Customer extends Model
{
    const CREATED_AT = CREATED_TIME;
    const UPDATED_AT = UPDATED_TIME;

    protected $fillable = [
        'name',
        'phone',
        'username',
        'password',
        'status',
        'region_id',
        'district_id',
        'platform_id',
        'address',
        'sort',
        'view_id',
        'email',
    ];
}
