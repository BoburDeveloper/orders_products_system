<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Block extends Model
{
    const CREATED_AT = CREATED_TIME;
    const UPDATED_AT = UPDATED_TIME;

    protected $fillable =[
      'name_uz',
      'name_ru',
      'additional_title_uz',
      'additional_title_ru',
      'status',
      'sort',
      'type',
    ];

    public function file() {
        return $this->hasMany(File::class, 'table_id', 'id')->where(['table_name'=>BLOCKS]);
    }
}
