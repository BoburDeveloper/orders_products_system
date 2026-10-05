FROM php:8.5-fpm-alpine

# PostgreSQL, GD va boshqa kerakli paketlar uchun Alpine dependencylari
RUN apk add --no-cache \
    libpq-dev \
    unzip \
    curl \
    freetype-dev \
    libjpeg-turbo-dev \
    libpng-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install -j$(nproc) pdo pdo_pgsql gd

# Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/backend