<?php
namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Gate;

class AuthServiceProvider extends ServiceProvider {

    public function boot()
    {
        Gate::define('update-deal', function ($user, $deal) {

            // 1. Nima kelayotganini logga yozamiz

            if (!$user) {
                return false;
            }

            // Admin tekshiruvi
            if ((int)$user->role_id === 1 && (int)$user->position_id === 1) {
                return true;
            }

            // Deal obyekt yoki massiv ekanligini hisobga olib ID ni olamiz
            $dealUserId = is_object($deal) ? $deal->user_id : ($deal['user_id'] ?? null);

            return (int)$user->id === (int)$dealUserId;
        });
    }
}
