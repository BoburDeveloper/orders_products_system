<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens; // <--- Mana bu kerak

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable; // <--- Shu yerga qo'shiladi

    // Agar created_time va updated_time ishlatayotgan bo'lsangiz:
    const CREATED_AT = CREATED_TIME;
    const UPDATED_AT = UPDATED_TIME;

    protected $fillable = [
        'name',
        'phone',
        'username',
        'password',
        'status',
        'role_id',
        'position_id',
        'platform_id',
        'sort',
        'view_id',
        'email',
        'region_ids',
    ];

    protected $hidden = [
        'password',
    ];

    public function platform() {
        return $this->belongsTo(PlatformType::class, 'platform_id');
    }

    public function role() {
        return $this->belongsTo(Role::class);
    }

    public function position() {
        return $this->belongsTo(Position::class);
    }

    public function file() {
        return $this->hasOne(File::class, 'table_id', 'id')
            ->where(['table_name'=>USERS]);
    }
}
