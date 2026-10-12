<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProductKeySpecification extends Model
{
    const CREATED_AT = CREATED_TIME;
    const UPDATED_AT = UPDATED_TIME;

    protected $fillable = [
            'name_uz',
            'name_ru',
            'key_type_id',
            'platform_id',
            'status',
            'sort',
        ];

    public function platform() {
        return $this->belongsTo(PlatformType::class);
    }
}
