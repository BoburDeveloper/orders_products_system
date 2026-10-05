<?php

use App\Http\Controllers\CRM\AuthController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CRM\SettingsController;

Route::get('home', function (){
    return response()->json([
        'status'=>'ok',
        'message'=>'IT WORKS',
    ]);
});

// Ochiq yo'nalishlar (Login qilish uchun)
Route::post('/login', [AuthController::class, 'login'])->name('login')->middleware('throttle:5,1');;



Route::get('/reloadcaptcha', [AuthController::class, 'reloadcaptcha']);

// Token talab qiladigan yopiq yo'nalishlar (Sanctum Middleware orqali)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me/{id?}', [AuthController::class, 'me']);
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/settings/create/{table}', [SettingsController::class, 'create']);
    Route::patch('/settings/update/{table}/{id}', [SettingsController::class, 'update']);
    Route::patch('/settings/deactivate/{table}/{id}', [SettingsController::class, 'deactivate']);
    Route::delete('/settings/delete/{table}/{id}', [SettingsController::class, 'delete']);
    Route::delete('/settings/delete-file/{id}', [SettingsController::class, 'deleteFile']);
    Route::get('/settings/list/{table}/{page_num}', [SettingsController::class, 'list']);
    Route::get('/settings/view/{table}/{id}', [SettingsController::class, 'view']);
    Route::post('/settings/multiple/{action}/{table}', [SettingsController::class, 'multiple_rows']);
    Route::patch('/settings/multiple/{action}/{table}/{id?}', [SettingsController::class, 'multiple_rows']);
    Route::delete('/settings/multiple/{action}/{table}/{id?}', [SettingsController::class, 'multiple_rows']);
});
