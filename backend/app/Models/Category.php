<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    const CREATED_AT = CREATED_TIME;
    const UPDATED_AT = UPDATED_TIME;

    protected $fillable = [
        'name_uz',
        'name_ru',
        'additional_title_uz',
        'additional_title_ru',
        'status',
        'parent_id',
        'has_children',
        'sort',
    ];

    public function parent() {
        return $this->belongsTo(Category::class);
    }

    public function file() {
        return $this->hasOne(File::class, 'table_id', 'id')->where(['table_name'=>CATEGORIES]);
    }
}
