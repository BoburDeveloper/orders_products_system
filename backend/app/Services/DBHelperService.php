<?php
namespace App\Services;

use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Schema;

class DBHelperService {

    public function table_columns($table, $string=false) {
        $columns = Schema::getColumnListing($table);
        if($string) {
            $columns = implode(',', $columns);
        }
        return $columns;
    }

    public function set_password_hash($password, $data=null, $key=null) {
        if(empty($data)) {
            return Hash::make($password);
        } else {
            $data[$key] = Hash::make($password);
            return  $data;
        }
    }

    public function validation_rules($table, $params=null) {
        $user_params = '';
        if(isset($params['user'])) {
            $user_params = ','.$params['user']->id;
        }
        $read = false;
        if(isset($params['read'])) {
            $read = $params['read'];
        }
        $columns = $this->table_columns($table);
        $validation = [];
        foreach ($columns as $key => $value) {
            if($read) {
                if (in_array($value, ['has_children'])) {
                    $validation[$value] = 'nullable|boolean';
                    $validation['condition.'.$value] = 'nullable|boolean';
                }
            } else {
                $validation[$value] = 'required';

                if(in_array($value, ['name_uz', 'name_ru', 'name'])) {
                    $validation[$value] .= '|string|max:255';
                }
                elseif(in_array($table, [USERS]) and in_array($value, ['phone'])) {
                    $validation[$value] .= '|integer|unique:'.USERS.','.$value.$user_params;
                }
                elseif(in_array($table, [USERS]) and in_array($value, ['username'])) {
                    $validation[$value] .= '|string|unique:'.USERS.','.$value.$user_params;
                }
                elseif(in_array($table, [USERS]) and in_array($value, ['view_id'])) {
                    $validation[$value] .= '|integer|unique:'.USERS.','.$value.$user_params;
                }
                elseif(in_array($table, [PRODUCT_VALUE_SPECIFICATIONS]) and in_array($value, ['product_id'])) {
                    $validation[$value] .= '|integer|exists:'.PRODUCTS.',id';
                }
                elseif(in_array($table, [PRODUCT_VALUE_SPECIFICATIONS]) and in_array($value, ['um_id'])) {
                    $validation[$value] .= '|integer|exists:'.UNIT_MEASUREMENTS.',id';
                }
                elseif(in_array($value, ['platform_id'])) {
                    $validation[$value] .= '|integer|exists:'.PLATFORM_TYPES.',id';
                }
                elseif(in_array($value, ['role_id'])) {
                    $validation[$value] .= '|integer|exists:'.ROLES.',id';
                }
                elseif(in_array($value, ['position_id'])) {
                    $validation[$value] .= '|integer|exists:'.POSITIONS.',id';
                }
                elseif(in_array($value, ['pkey_id'])) {
                    $validation[$value] .= '|integer|exists:'.PRODUCT_KEY_SPECIFICATIONS.',id';
                }
                elseif(in_array($value, ['type_currency_id'])) {
                    $validation[$value] .= '|integer|exists:'.CURRENCIES.',id';
                }
                elseif(in_array($value, ['firm_id'])) {
                    $validation[$value] .= '|integer|exists:'.FIRMS.',id';
                }
                elseif(in_array($value, ['category_id'])) {
                    $validation[$value] .= '|integer|exists:'.CATEGORIES.',id';
                }
                elseif(in_array($value, ['type_product_id'])) {
                    $validation[$value] .= '|integer|exists:'.TYPES_PRODUCTS.',id';
                }
                elseif(in_array($value, ['type_discount_id'])) {
                    $validation[$value] .= '|integer|exists:'.DISCOUNTS.',id';
                }
                elseif(in_array($value, ['type_delivery_id'])) {
                    $validation[$value] .= '|integer|exists:'.TYPES_DELIVERY.',id';
                }
                elseif(in_array($value, ['type_payment_id'])) {
                    $validation[$value] .= '|integer|exists:'.TYPES_PAYMENT.',id';
                }
                //optional
                elseif(in_array($value, ['status', 'sort', 'id'])) {
                    $validation[$value] = 'nullable|integer';
                }
                elseif(in_array($value, ['created_time', 'updated_time', 'remember_token', 'email_verified_at', 'password'])) {
                    $validation[$value] = 'nullable';
                }
                elseif (in_array($table, ['categories']) and in_array($value, ['parent_id'])) {
                    $validation[$value] = 'nullable|integer';
                }
            }


        }
        return $validation;
    }

    public function request_to_binding($params) {
        $sql_columns = '';
        $bindings = [];
        foreach ($params as $key => $value) {
            $sql_columns .= ' and '.$key.' = ?';
            array_push($bindings, $value);
        }
        return [
          'sql_columns'=>$sql_columns,
          'bindings'=>$bindings,
        ];
    }

    public function detect_platform_id($params=null) {
        return 1;
    }

}
