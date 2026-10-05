<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class File extends Model
{
    const CREATED_AT = CREATED_TIME;
    const UPDATED_AT = UPDATED_TIME;

    protected $fillable = [
        'link',
        'table_name',
        'table_id',
        'type',
        'status',
        'sort',
    ];

    public function table(){
        return $this->belongsTo();
    }
}
