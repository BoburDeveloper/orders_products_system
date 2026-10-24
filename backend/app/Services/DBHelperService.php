<?php
namespace App\Services;

use App\Models\Order;
use App\Models\Product;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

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
                elseif(in_array($value, ['created_time', 'updated_time', 'remember_token', 'email_verified_at', 'password', 'comment'])) {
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
        $is_search = $params['is_search'] ?? null;
        $i = 0;
        $ccount = count($conditon);
        foreach ($conditon as $key => $value) {
            $i++;
            if($is_search) {
                $or_operator = 'or';
                if($i===1) {
                    $sql_columns .= ' and (';
                    $or_operator = '';
                }

                $value = '%'.mb_strtolower($value, 'UTF-8').'%';
                $sql_columns .= " {$or_operator} lower(".$params['table_prefix'].$key.") LIKE ? ";

                if($i===$ccount) {
                    $sql_columns .= ' )';
                }
            } else {
                $sql_columns .= ' and '.$params['table_prefix'].$key.' = ?';
            }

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
        if(in_array($table, [PRODUCTS, FIRMS, BLOCKS, DEALS]) and isset($params['join_exist']) and $params['join_exist']) {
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
        $join_main_relation = null;
        if(!empty($tjoin)) {
            if($num_tjoin>=1) {
                $join_table = $tjoin[0];
                if($join_table==FILES) {
                    $join_column = 'table_id';
                    $join_column_second = 'table_name';
                    $own_column = 'id';
                    $own_column_second = $table;
                    $join_where = "{$join_prefix}{$join_column} = {$table_prefix}{$own_column} and {$join_prefix}{$join_column_second} = '{$own_column_second}'
                                        and s.id = (select min(f.id) from files f where f.table_id=t.id and f.table_name='{$table}')";
                } elseif ($join_table==CUSTOMERS) {
                    $join_column = 'id';
                    $own_column = 'customer_id';
                    $join_where = "{$join_prefix}{$join_column} = {$table_prefix}{$own_column}";
                }
            }
            if($num_tjoin>=2) {
                $join_table_second = $tjoin[1];

                if($join_table_second==USERS) {
                    $join_column_second_second = 'id';
                    $own_column_second_second = 'user_id';
                    $join_prefix_second = 'z.';
                    $join_where_second = "{$join_prefix_second}{$join_column_second_second} = {$table_prefix}{$own_column_second_second}";
                    $join_alias_second = 'z';
                    $join_main_relation = "left join {$join_table_second} {$join_alias_second} on {$join_where_second}";
                }
            }
            if($num_tjoin==3) {
                $join_table_second = $tjoin[2];

                if($join_table_second==TAGS) {
                    $join_column_second_second = 'id';
                    $own_column_second_second = 'tag_id';
                    $join_prefix_second = 'p.';
                    $join_where_second = "{$join_prefix_second}{$join_column_second_second} = {$table_prefix}{$own_column_second_second}";
                    $join_alias_second = 'p';
                    $join_main_relation .= "\n left join {$join_table_second} {$join_alias_second} on {$join_where_second}";
                }
            }
            $table_alias = strtr($table_prefix, ['.'=>'']);
            $join_alias = strtr($join_prefix, ['.'=>'']);
            $sql = "select {$columns} from ".env('DB_PREFIX')."{$table} {$table_alias}
                    left join {$join_table} {$join_alias} on {$join_where}
                    {$join_main_relation}
                    where 1=1 {$rbindings['sql_columns']}
                    order by {$table_prefix}{$sort_column} {$sort_type} LIMIT ? OFFSET ?";

        } else {
            $sql = "select ".$columns." from ".env('DB_PREFIX').$table." where 1=1 ".$rbindings['sql_columns']. " order by ".$sort_column. " ".$sort_type. " LIMIT ? OFFSET ?";
        }

        return $sql;
    }

    public function join_columns($tjoin, $params=null) {
        extract($params);
        $result = [];
        if($num_tjoin>=1) {
            $join_table = $tjoin[0];
            if($join_table==FILES) {
                $result = [$join_prefix.'link'];
            } elseif($join_table==CUSTOMERS) {
                $result = [$join_prefix.'name', $join_prefix.'phone'];
            }
        }
        if($num_tjoin>=2) {
            $join_table = $tjoin[1];
            if($join_table==USERS) {
                $result = array_merge($result, ['z.name as user_name', 'z.view_id']);
            }
        }
        if($num_tjoin==3) {
            $join_table = $tjoin[2];
            if($join_table==TAGS) {
                $result = array_merge($result, ['p.name as tag_name']);
            }
        }


        return $result;
    }

    public function save_multiple($params) {
        extract($params);
        $result = null;
        if(isset($multiple) and $mtable=ORDERS) {
            $column = array_key_first($multiple);
            foreach ($multiple[$column] as $key => $value) {
                $request_data = [
                    'product_id'=>$value,
                    'customer_id'=>$data->customer_id,
                    'deal_id'=>$data->id,
                    'status'=>$data->status,
                    'sort'=>$data->sort,
                ];
                $singular = Str::singular($mtable);
                $modelName = Str::studly($singular);
                $modelClass = 'App\Models\\'.$modelName;
                if(class_exists($modelClass)) {
                    if($method=='create') {
                        $model = new $modelClass;
                        $result = $model->create($request_data);
                    } elseif($method=='update') {
                        $model = $modelClass::where(['deal_id'=>$data->id, 'customer_id'=>$data->customer_id, 'product_id'=>$value])->first();
                        if(empty($model)) {
                            $model = new $modelClass;
                            $result = $model->create($request_data);
                        }
                        $result = $model->update($request_data);
                    } elseif ($method=='delete') {
                        $model = $modelClass::where(['deal_id'=>$data->id, 'customer_id'=>$data->customer_id, 'product_id'=>$value])->first();
                        $result = $model->delete();
                    }

                } else {
                    abort(NOT_FOUND_CODE, 'Ushbu so\'rov bo\'yicha model topilmadi.');
                }



            }
        }
        return  $result;
    }


}
