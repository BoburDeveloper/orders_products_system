<?php
namespace App\Traits;

trait SiteHelperTrait {
    public function set_default_value($key, $data, $default) {
        $data[$key] =  $data[$key] ?? $default;
        return $data;
    }
}
