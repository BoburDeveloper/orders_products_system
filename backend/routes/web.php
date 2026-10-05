<?php

use Illuminate\Support\Facades\Route;
use Mews\Captcha\Facades\Captcha;
use App\Http\Controllers\CRM\AuthController;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/api/welcome', function (){
    return view('welcome');
});

Route::get('/get-captcha', function () {
    return response()->json([
        'status' => 'success',
        // SVG formatidagi captcha kodini to'g'ridan-to'g'ri qaytaramiz
        'svg' => Captcha::create('flat', true) // true - array/string qaytarishi uchun
    ]);
});

Route::get('sanctum/csrf-token', function (){
   return csrf_token();
});


Route::post('/logout', [AuthController::class, 'logout']);
