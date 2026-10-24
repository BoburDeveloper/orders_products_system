<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Role extends Model
{
    const CREATED_AT = CREATED_TIME;
    const UPDATED_AT = UPDATED_TIME;

    protected $fillable = [
        'name',
        'status',
        'sort',
    ];
}
