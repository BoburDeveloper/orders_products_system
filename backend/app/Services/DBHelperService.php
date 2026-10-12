<?php
namespace App\Services;

use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Schema;

class DBHelperService {

    public function table_columns($table, $params=null) {
        $string = $params['string'] ?? null;
        $table_prefix = null;
        if(isset($params['table_prefix'])) {
            $table_prefix = $params['table_prefix'];
        }
        $columns = Schema::getColumnListing($table);
        foreach ($columns as $key => $value) {
            $columns[$key] = $table_prefix.$value;
        }
        if(isset($params['join_columns'])) {
            $columns = array_merge($columns, $params['join_columns']);
            }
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

    public function request_to_binding($conditon, $params=null) {
        $sql_columns = '';
        $bindings = [];
        foreach ($conditon as $key => $value) {
            $sql_columns .= ' and '.$params['table_prefix'].$key.' = ?';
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

    public function table_prefix_ornot($table, $params=null) {
        $table_prefix = null;
        $join_prefix = null;
        if(in_array($table, [PRODUCTS, FIRMS, BLOCKS]) and isset($params['join_exist']) and $params['join_exist']) {
            $table_prefix = 't.';
            $join_prefix = 's.';
        }
        return [
          'table_prefix'=>$table_prefix,
          'join_prefix'=>$join_prefix,
        ];
    }

    public function selct_join_not($params=null) {
        extract($params);
        if(!empty($tjoin)) {
            if($num_tjoin==1) {
                $join_table = $tjoin[0];
            }
            if($join_table=='files') {
                $join_column = 'table_id';
                $join_column_second = 'table_name';
                $own_column = 'id';
                $own_column_second = $table;
            }
            $table_alias = strtr($table_prefix, ['.'=>'']);
            $join_alias = strtr($join_prefix, ['.'=>'']);
            $sql = "select {$columns} from ".env('DB_PREFIX')."{$table} {$table_alias}
                    left join files {$join_alias} on {$join_prefix}{$join_column} = {$table_prefix}{$own_column} and {$join_prefix}{$join_column_second} = '{$own_column_second}'
                                        and s.id = (select min(f.id) from files f where f.table_id=t.id and f.table_name='{$table}')
                    where 1=1 {$rbindings['sql_columns']}
                    order by {$table_prefix}{$sort_column} {$sort_type} LIMIT ? OFFSET ?";

        } else {
            $sql = "select ".$columns." from ".env('DB_PREFIX').$table." where 1=1 ".$rbindings['sql_columns']. " order by ".$sort_column. " ".$sort_type. " LIMIT ? OFFSET ?";
        }

        return $sql;
    }

}
