<?php
namespace App\Http\Controllers\CRM;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Services\DBHelperService;

class AuthController extends Controller
{
    // LOGIN (POST /api/login)
    public function login(Request $request)
    {
        $request->validate([
            'username' => 'required|string', // yoki phone
            'password' => 'required|string',
//            'captcha' => 'required|string|captcha', // <--- Mana shu tekshiradi
        ]);

        // Foydalanuvchini topamiz
        $user = User::where('username', $request->username)
            ->orWhere('phone', $request->username)
            ->first();

        // Parolni tekshiramiz
        if (! $user || ! Hash::check($request->password, $user->password)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Login yoki parol xato kiritildi.'
            ], VALIDATION_ERROR_CODE);
        }

        // Agar statusi 0 (noaktiv) bo'lsa, kirishga ruxsat bermaslik mantig'i:
        if ($user->status === 0) {
            return response()->json([
                'message' => 'Ваш аккаунт деактивирован.'
            ], PERMISSION_DENIED_CODE);
        }

        // 1. BRAUZER UCHUN: Sessiya yaratish (Sanctum SPA Auth)
        if($request->hasSession()) {
            Auth::login($user);
            $request->session()->regenerate(); // Sessiya o'g'irlanishiga qarshi himoya
        }


        // 2. MOBIL/BOT UCHUN: Bearer token yaratish
        $token = $user->createToken('nuxt_token')->plainTextToken;

        return response()->json([
            'status' => 'success',
            'message' => 'Tizimga muvaffaqiyatli kirildi',
            'token' => $token,
            'user' => $user
        ]);
    }

    public function register(Request $request, DBHelperService $DBHelperService) {
        $request->validate([
            'name'=>'required|string|max:255',
            'phone'=>'required|string|max:50|unique:'.USERS.',phone',
            'username'=>'required|string|max:100|unique:'.USERS.',username',
            'password'=>'required|string|min:8',
            'role_id'=>'required|integer|exists:'.ROLES.',id',
            'position_id'=>'required|integer|exists:'.POSITIONS.',id',
            'platform_id'=>'required|integer|exists:'.PLATFORM_TYPES.',id',
            'status'=>'nullable|integer',
            'sort'=>'nullable|integer',
            'view_id'=>'required|integer|unique:'.USERS.',view_id',

        ]);

        $request_data = $DBHelperService->set_password_hash($request->all());
        $request_data = $this->set_default_value('status', $request_data, 1);
        $request_data = $this->set_default_value('sort', $request_data, 0);

        $user = User::create($request_data);

        // 3. Javob qaytarish (token bilan yoki oddiy xabar)
        return response()->json([
            'message' => 'Foydalanuvchi muvaffaqiyatli ro\'yxatdan o\'tdi!',
            'user'    => $user
        ], SUCCESS_CREATE_CODE);
    }

    // LOGOUT (POST /api/logout - Token bilan himoyalangan)
    public function logout(Request $request)
    {
        // 1. API Tokenni o'chirish (agar so'rov mobildan token orqali kelgan bo'lsa)
        if ($request->bearerToken()) {
            $request->user()->currentAccessToken()->delete();
        }

        // 2. Brauzer sessiyasini o'chirish (Sanctum SPA)
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'status' => 'success',
            'message' => 'Tizimdan chiqildi'
        ]);
    }

    public function reloadCaptcha()
    {
        return response()->json([
            'status' => 'success',
            'captcha_image' => captcha_img('flat') // Yangi rasm generatsiya qilib linkini beradi
        ]);
    }

    // ME (GET /api/me - Hozirgi kirgan foydalanuvchini olish)
    public function me(Request $request, $id=null)
    {
        // User bilan birga uning sm_image munosabatini ham qo'shib yuklaymiz
        if(empty($id)) {
            $user = $request->user()->load('file');
        } else {
            $user = User::with('file')->findOrFail($id);
        }

        return response()->json([
            'status' => 'success',
            'data' => $user
        ]);
    }
}
