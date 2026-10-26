<?php
namespace App\Traits;

trait SiteHelperTrait {
    public function set_default_value($key, $data, $default=null) {
            if(isset($data[$key]) and str_contains($key, '_ids') and is_array($data[$key]) and is_null($default)) {
                $data[$key] = implode(',', $data[$key]);
            }
            elseif(isset($default)) {
                $data[$key] =  $data[$key] ?? $default;
            }



        return $data;
    }
}
