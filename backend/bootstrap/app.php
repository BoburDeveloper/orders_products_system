<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Http\Exceptions\ThrottleRequestsException;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;

//Commands
//table names
define('USERS', 'users');
define('POSITIONS', 'positions');
define('PLATFORM_TYPES', 'platform_types');
define('PRODUCT_KEY_SPECIFICATIONS', 'product_key_specifications');
define('PRODUCT_VALUE_SPECIFICATIONS', 'product_value_specifications');
define('ROLES', 'roles');
define('PRODUCTS', 'products');
define('UNIT_MEASUREMENTS', 'unit_measurements');
define('CURRENCIES', 'currencies');
define('FIRMS', 'firms');
define('CATEGORIES', 'categories');
define('TYPES_PRODUCTS', 'types_products');
define('TYPES_DELIVERY', 'types_delivery');
define('TYPES_PAYMENT', 'types_payment');
define('DISCOUNTS', 'discounts');
define('BLOCKS', 'blocks');
define('IMAGES', 'images');
define('MIN_LIMIT', 20);
define('MAX_LIMIT', 50);
define('TOTAL_COUNT_NUM', 201);
define('FILES', 'files');
define('ORDERS', 'orders');
define('DEALS', 'deals');
define('CUSTOMERS', 'customers');
define('TAGS', 'tags');

//column names
define('CREATED_TIME', 'created_time');
define('UPDATED_TIME', 'updated_time');
define('SUCCESS_CREATE_CODE', 201);
define('SUCCESS_UPDATE_CODE', 201);
define('SUCCESS_DELETE_CODE', 201);
define('SUCCESS_SELECT_CODE', 200);
define('NOT_FOUND_CODE', 404);
define('PERMISSION_DENIED_CODE', 403);
define('VALIDATION_ERROR_CODE', 422);
define('SM_IMAGE_SIZE', 500);
define('LG_IMAGE_SIZE', 1600);

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->statefulApi();
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );

        // Limitdan o'tib ketgandagi xatolikni ushlab qolamiz
        $exceptions->render(function (ThrottleRequestsException $e, Request $request) {
            return response()->json([
                'status' => 'error',
                'message' => 'Too many attempts have been made. Please try again in 1 minute.'
            ], 429);
        });

    })->create();
