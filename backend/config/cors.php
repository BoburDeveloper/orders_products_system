<?php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie', 'get-captcha', 'login', 'logout'],

    'allowed_methods' => ['*'],

    'allowed_origins' => ['http://localhost:3000', 'http://localhost', 'http://127.0.0.1:8000', 'http://orders.jobresume.uz', 'https://orders.jobresume.uz'], // 3000-port aniq ko'rsatilishi shart!

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => true, // MUHIM: Cookie o'tishi uchun true bo'lishi shart!
];
