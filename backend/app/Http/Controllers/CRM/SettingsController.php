<?php
namespace App\Http\Controllers\CRM;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\DBHelperService;
use App\Services\FileUploadService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
use PDO;
use Illuminate\Pagination\LengthAwarePaginator;
use App\Models\File as FileModel;

class SettingsController extends Controller
{

    public function create(Request $request, DBHelperService $DBHelperService, FileUploadService $fileUploadService, $table) {

        $singular = Str::singular($table);
        $modelName = Str::studly($singular);
        $modelClass = 'App\Models\\'.$modelName;
        if(class_exists($modelClass)) {
            $model = new $modelClass;
        } else {
            abort(NOT_FOUND_CODE, 'Ushbu so\'rov bo\'yicha model topilmadi.');
        }

        $columns = $DBHelperService->table_columns($table);
        $request['platform_id'] = $DBHelperService->detect_platform_id();
        $request->validate($DBHelperService->validation_rules($table));

        $request_data = $this->set_default_value('status', $request->all(), 1);
        $request_data = $this->set_default_value('sort', $request->all(), 0);
        $request_data = $this->set_default_value('region_ids', $request->all(), null);

        $data = $model->create($request_data);

        if($request->input('mtable')) {
            $mtable = $request->input('mtable');
            $multiple = [];
            foreach($request->all() as $key => $value) {
              if(is_array($value)) {
                  $multiple[$key] = $value;
              }
            }
            $second_save = $DBHelperService->save_multiple(['mtable'=>$mtable, 'data'=>$data, 'multiple'=>$multiple, 'method'=>__FUNCTION__]);
        }

        //File upload
        if ($request->file()) {
            // Barcha kelgan fayllarni (kalitlari bilan) aylanib chiqamiz
            foreach ($request->file() as $fileKey => $fileData) {

                // Fayl bitta bo'lsa uni massivga o'raymiz, ko'p bo'lsa o'z holicha qoldiramiz
                // Bu single va multiple farqini yo'qotib, universal loop qilish imkonini beradi
                $files = is_array($fileData) ? $fileData : [$fileData];

                // Endi bemalol aylanib chiqib, bazaga saqlayveramiz
                foreach ($files as $file) {
                    if ($file->isValid()) {
                        $fileUploadService->uploadImage($file, $table, $data->id, ['type' => $fileKey]);
                    }
                }
            }
        }

        return response()->json([
           'code'=>SUCCESS_CREATE_CODE,
           'message'=>'Successfully inserted!',
           'data'=>$data,
        ],SUCCESS_CREATE_CODE);
    }

    public function update(Request $request, DBHelperService $DBHelperService, FileUploadService $fileUploadService, $table, $id) {
        $singular = Str::singular($table);
        $modelName = Str::studly($singular);
        $modelClass = 'App\Models\\'.$modelName;
        if(class_exists($modelClass)) {
            $model = $modelClass::find($id);
            if(empty($model)) {
                abort(NOT_FOUND_CODE, 'Ushbu so\'rov bo\'yicha ma\'lumot topilmadi.');
            }
        } else {
            abort(NOT_FOUND_CODE, 'Ushbu so\'rov bo\'yicha model topilmadi.');
        }

        if($table==DEALS and Gate::denies('update-deal', $model)) {
            return response()->json([
                'code'=>PERMISSION_DENIED_CODE,
                'message'=>'You don\'nt have permission for this item - id:'.$id,
                'data'=>$model,
            ],PERMISSION_DENIED_CODE);
        }

        $columns = $DBHelperService->table_columns($table);
        if($request->user() and empty($id)) {
            $user = $request->user();
        } elseif ($table==USERS and isset($id)) {
            $user = $model;
        }
        $params = [];
        if(isset($user)) {
            $params = ['user'=>$user];
        }
        $request->validate($DBHelperService->validation_rules($table, $params));

        $request_data = $this->set_default_value('status', $request->all(), 1);
        $request_data = $this->set_default_value('sort', $request->all(), 0);
        $request_data = $this->set_default_value('region_ids', $request->all(), null);

        if($request->filled('password')) {
            $request_data['password'] = Hash::make($request->input('password'));
        }
        $data = $model->update($request_data);
        $data = $model;

        if($request->input('mtable')) {
            $mtable = $request->input('mtable');
            $multiple = [];
            foreach($request->all() as $key => $value) {
                if(is_array($value)) {
                    $multiple[$key] = $value;
                }
            }
            $second_save = $DBHelperService->save_multiple(['mtable'=>$mtable, 'data'=>$data, 'multiple'=>$multiple, 'method'=>__FUNCTION__]);
        }

        //File upload
        if ($request->file()) {
            // Barcha kelgan fayllarni (kalitlari bilan) aylanib chiqamiz
            foreach ($request->file() as $fileKey => $fileData) {

                // Fayl bitta bo'lsa uni massivga o'raymiz, ko'p bo'lsa o'z holicha qoldiramiz
                // Bu single va multiple farqini yo'qotib, universal loop qilish imkonini beradi
                $files = is_array($fileData) ? $fileData : [$fileData];

                // Endi bemalol aylanib chiqib, bazaga saqlayveramiz
                foreach ($files as $file) {
                    if ($file->isValid()) {
                        $fileUploadService->uploadImage($file, $table, $data->id, ['type' => $fileKey]);
                    }
                }
            }
        }

        return response()->json([
            'code'=>SUCCESS_UPDATE_CODE,
            'message'=>'Successfully updated! - id:'.$id,
            'data'=>$data,
        ],SUCCESS_UPDATE_CODE);
    }

    public function delete(Request $request, DBHelperService $DBHelperService, $table, $id) {

        $singular = Str::singular($table);
        $modelName = Str::studly($singular);
        $modelClass = 'App\Models\\'.$modelName;
        if(class_exists($modelClass)) {
            $model = $modelClass::find($id);
            if(empty($model)) {
                abort(NOT_FOUND_CODE, 'Ushbu so\'rov bo\'yicha ma\'lumot topilmadi.');
            }
        } else {
            abort(NOT_FOUND_CODE, 'Ushbu so\'rov bo\'yicha model topilmadi.');
        }

        if($table==DEALS and Gate::denies('update-deal', $model)) {
            return response()->json([
                'code'=>PERMISSION_DENIED_CODE,
                'message'=>'You don\'nt have permission for this item - id:'.$id,
                'data'=>$model,
            ],PERMISSION_DENIED_CODE);
        }

        if($request->input('mtable')) {
            $mtable = $request->input('mtable');
            $multiple = [];
            foreach($request->all() as $key => $value) {
                if(is_array($value)) {
                    $multiple[$key] = $value;
                }
            }
            $second_save = $DBHelperService->save_multiple(['mtable'=>$mtable, 'data'=>$data, 'multiple'=>$multiple, 'method'=>__FUNCTION__]);
        }

        $files = FileModel::where(['table_id'=>$id, 'table_name'=>$table])->get();

        $this->removePhysicalFiles($files);

        $data = $model->delete();

        return response()->json([
            'code'=>SUCCESS_DELETE_CODE,
            'message'=>'Successfully deleted! - id:'.$id,
            'data'=>$data,
        ],SUCCESS_DELETE_CODE);
    }

    public function deactivate(Request $request, DBHelperService $DBHelperService, $table, $id) {

        $singular = Str::singular($table);
        $modelName = Str::studly($singular);
        $modelClass = 'App\Models\\'.$modelName;
        if(class_exists($modelClass)) {
            $model = $modelClass::find($id);
            if(empty($model)) {
                abort(NOT_FOUND_CODE, 'Ushbu so\'rov bo\'yicha ma\'lumot topilmadi.');
            }
        } else {
            abort(NOT_FOUND_CODE, 'Ushbu so\'rov bo\'yicha model topilmadi.');
        }

        if($table==DEALS and Gate::denies('update-deal', $model)) {
            return response()->json([
                'code'=>PERMISSION_DENIED_CODE,
                'message'=>'You don\'nt have permission for this item - id:'.$id,
                'data'=>$model,
            ],PERMISSION_DENIED_CODE);
        }

        $model->status = 0;
        $data = $model->save();

        return response()->json([
            'code'=>SUCCESS_DELETE_CODE,
            'message'=>'Successfully deactivated! - id:'.$id,
            'data'=>$data,
        ],SUCCESS_DELETE_CODE);
    }

    public function list(Request $request, DBHelperService $DBHelperService, $table, $page_num=1) {
        $condition = [
            ['status', '>', 0]
        ];
        $sort_column = 'ID';
        $sort_type = 'DESC';
        $tjoin = [];
        $rbindings = [
          'sql_columns'=>'',
          'bindings'=>[],
        ];

        if($request->input('tjoin')) {
            $tjoin = $request->input('tjoin');
        }
        $num_tjoin = count($tjoin);
        $table_prefix = null;
        $join_prefix = null;
        if($num_tjoin>0) {
            $tprefixes = $DBHelperService->table_prefix_ornot($table, ['join_exist'=>true]);
            $table_prefix = $tprefixes['table_prefix'];
            $join_prefix = $tprefixes['join_prefix'];
        }

        if($request->input('condition')) {
            $condition = $request->input('condition');
            $request->validate($DBHelperService->validation_rules($table, ['read'=>true]));
            $rbindings = $DBHelperService->request_to_binding($condition, ['table_prefix'=>$table_prefix]);
        }
        if($request->input('sort_column')) {
            $sort_column = $request->input('sort_column');
        }
        if($request->input('sort_type')) {
            $sort_type = $request->input('sort_type');
        }

        if($request->input('search')) {
            $search = $request->input('search');
            $search_bindings = $DBHelperService->request_to_binding($search, ['table_prefix'=>$table_prefix, 'is_search'=>true]);

            $rbindings['sql_columns'] .= $search_bindings['sql_columns'];
            $rbindings['bindings'] = array_merge($rbindings['bindings'], $search_bindings['bindings']);
        }

        $limit = MIN_LIMIT;
        $offset = ($page_num-1) * $limit;

        $params_column = ['string'=>true, 'table_prefix'=>$table_prefix, 'join_prefix'=>$join_prefix];

        if(isset($join_prefix)) {
            $join_columns = $DBHelperService->join_columns($tjoin, ['num_tjoin'=>$num_tjoin, 'join_prefix'=>$join_prefix]);
            $params_column['join_columns'] = $join_columns;
        }

        $columns = $DBHelperService->table_columns($table, $params_column);

        $pdo = DB::getPdo();

        $sql_count = "SELECT COUNT(id) AS total_count
                        FROM (
                            SELECT id
                            FROM ".env('DB_PREFIX').$table."
                            WHERE status > 0
                            LIMIT ".TOTAL_COUNT_NUM."
                        ) sub;";
        $stmt = $pdo->prepare($sql_count);
        $stmt->execute();
        $num_result = $stmt->fetch();

        $params_sql = compact(
            'table',
            'tjoin',
            'num_tjoin',
            'columns',
            'rbindings',
            'sort_type',
            'sort_column',
        );
        $params_sql = array_merge($params_sql, $params_column);

        $sql = $DBHelperService->selct_join_not($params_sql);

        array_push($rbindings['bindings'], $limit, $offset);

        $stmt = $pdo->prepare($sql);

        $stmt->execute($rbindings['bindings']);
        $result = $stmt->fetchAll(PDO::FETCH_ASSOC);

            $paginator = new LengthAwarePaginator(
                $result,
                $num_result['total_count'],
                $limit,
                $page_num,
                [
                    'path'=>$request->url(),
                    'query'=>$request->query(),
                ]

            );

        return response()->json([
           'code'=>SUCCESS_SELECT_CODE,
           'message'=>'Successfully received list!',
           'data'=>$paginator->items(),
        ],SUCCESS_SELECT_CODE);

    }

    public function view(Request $request, DBHelperService $DBHelperService, $table, $id) {
        $singular = Str::singular($table);
        $modelName = Str::studly($singular);
        $modelClass = 'App\Models\\'.$modelName;

        if(class_exists($modelClass)) {
            $query = $modelClass::query();

            if(method_exists($modelClass, 'file')) {
                $query->with('file');
            }

            if($request->input('relation')) {
                $relation = $request->input('relation');
                if(is_array($relation)) {
                    foreach ($relation as $key => $value) {
                        $query->with($value);
                    }
                }
            }

            $model = $query->find($id);

            if(empty($model)) {
                abort(NOT_FOUND_CODE, 'Ushbu so\'rov bo\'yicha ma\'lumot topilmadi.');
            }
        } else {
            abort(NOT_FOUND_CODE, 'Ushbu so\'rov bo\'yicha model topilmadi.');
        }


        $data = $model;

        return response()->json([
            'code'=>SUCCESS_SELECT_CODE,
            'message'=>'The requested information was found!',
            'data'=>$data,
        ],SUCCESS_SELECT_CODE);
    }

    public function deleteFile(Request $request, $id) {
        $condition = $request->input('condition', null); // type => avatar kabi parametrlar uchun

        if (!$id) {
            abort(400, 'table_name va table_id parametrlar majburiy.');
        }

        $where = ['id'=>$id];
        if(isset($condition)) {
            $where = array_merge($where, $condition);
        }
        $files = FileModel::where($where)->get();

        if ($files->isEmpty()) {
            abort(NOT_FOUND_CODE, 'O\'chirish uchun fayl topilmadi.');
        }

        // Yordamchi metodga uzatamiz
        $this->removePhysicalFiles($files);

        return response()->json([
            'code' => SUCCESS_DELETE_CODE,
            'message' => 'Fayl muvaffaqiyatli o\'chirildi!',
        ], SUCCESS_DELETE_CODE);
    }

    private function removePhysicalFiles($files) {
        foreach ($files as $file) {
            // basename() - agar bazada link "/storage/images/lg/avatar.png" bo'lsa, faqat "avatar.png" ni ajratib oladi
            $filename = basename($file->link);

            if (Storage::disk('public')->exists('images/lg/' . $filename)) {
                Storage::disk('public')->delete('images/lg/' . $filename);
            }
            if (Storage::disk('public')->exists('images/sm/' . $filename)) {
                Storage::disk('public')->delete('images/sm/' . $filename);
            }

            $file->delete();
        }
    }

    public function multiple_rows(Request $request, $action, $table, $id=null) {
        $rows = [];
        foreach($request->all() as $key1 => $value1) {
            if(is_array($value1)) {
                $rows = $request->all()[$key1];
            }
        }
        $result = [];
        foreach ($rows as $key2 => $value2) {
            $rowId = $value2['id'];
            $rowRequest = clone $request;
            $rowRequest->merge($value2);
            if ($request->method()=='POST' and $action=='create') {
                $result[$action] =  $this->create($rowRequest, app(DBHelperService::class), app(FileUploadService::class), $table);
            } elseif($request->method()=='PATCH' and $action=='update') {
                $result[$action] =  $this->update($rowRequest, app(DBHelperService::class), app(FileUploadService::class), $table, $rowId);
            } elseif ($request->method()=='PATCH' and $action=='deactivate') {
                $result[$action] =  $this->deactivate($rowRequest, app(DBHelperService::class), $table, $rowId);
            } elseif ($request->method()=='DELETE' and $action=='delete') {
                $result[$action] =  $this->delete($rowRequest, app(DBHelperService::class), $table, $rowId);
            }
        }

        if(isset($result[$action])) {
            return response()->json([
                'code'=>SUCCESS_UPDATE_CODE,
                'message'=>'Successfully '.$action.'d all rows!',
            ], SUCCESS_UPDATE_CODE);
        }

    }

}
