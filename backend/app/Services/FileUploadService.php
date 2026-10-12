<?php
namespace App\Services;

use App\Models\File;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Str;
use App\Models\File as FileModel;
use Intervention\Image\Facades\Image; // v2 uchun Facade
use Illuminate\Support\Facades\Storage;

class FileUploadService{

    public function uploadImage($file, $tableName, $recordId, $params)
    {
        // 1. Agar rasm kelmagan bo'lsa, chiqib ketamiz
        if (!$file) {
            return null;
        }

        $type = 'image';
        if(isset($params['type'])) {
            $type = $params['type'];
        }

        if(in_array($type, ['avatar', 'image', 'desktop_image', 'mobile_image'])) {
            // 2. Eski fayllarni tozalash
            $oldFiles = FileModel::where(['table_id'=>$recordId, 'table_name'=>$tableName, 'type'=>$type])
                ->get();

            foreach ($oldFiles as $oldFile) {
                if (Storage::disk('public')->exists('images/lg/' . $oldFile->link)) {
                    Storage::disk('public')->delete('images/lg/' . $oldFile->link);
                }
                if (Storage::disk('public')->exists('images/sm/' . $oldFile->link)) {
                    Storage::disk('public')->delete('images/sm/' . $oldFile->link);
                }
                $oldFile->delete();
            }
        }

        // 3. Papkalarni tekshirish
        if (!Storage::disk('public')->exists('images/lg')) {
            Storage::disk('public')->makeDirectory('images/lg');
        }
        if (!Storage::disk('public')->exists('images/sm')) {
            Storage::disk('public')->makeDirectory('images/sm');
        }

        $filename = Str::uuid() . '.' . $file->getClientOriginalExtension();
        $filePath = $file->getRealPath();

        list($origWidth, $origHeight) = getimagesize($filePath);
        $extension = strtolower($file->getClientOriginalExtension());

        // Original rasmni manba sifatida ochamiz
        $source = match($extension) {
            'png' => imagecreatefrompng($filePath),
            'webp' => imagecreatefromwebp($filePath),
            default => imagecreatefromjpeg($filePath),
        };

        // --- 1. 1600px versiyasini yasash (proporsional) ---
        $maxLgWidth = 1600;
        if ($origWidth > $maxLgWidth) {
            $lgWidth = $maxLgWidth;
            $lgHeight = (int) ($origHeight * ($maxLgWidth / $origWidth));
        } else {
            $lgWidth = $origWidth;
            $lgHeight = $origHeight;
        }

        $lgImage = imagecreatetruecolor($lgWidth, $lgHeight);
        imagecopyresampled($lgImage, $source, 0, 0, 0, 0, $lgWidth, $lgHeight, $origWidth, $origHeight);

        $largePath = storage_path('app/public/images/lg/' . $filename);
        match($extension) {
            'png' => imagepng($lgImage, $largePath, 8),
            'webp' => imagewebp($lgImage, $largePath, 80),
            default => imagejpeg($lgImage, $largePath, 80),
        };
        imagedestroy($lgImage);

        // --- 2. 500px versiyasini yasash (proporsional) ---
        $maxSmWidth = 500;
        if ($origWidth > $maxSmWidth) {
            $smWidth = $maxSmWidth;
            $smHeight = (int) ($origHeight * ($maxSmWidth / $origWidth));
        } else {
            $smWidth = $origWidth;
            $smHeight = $origHeight;
        }

        $smImage = imagecreatetruecolor($smWidth, $smHeight);
        imagecopyresampled($smImage, $source, 0, 0, 0, 0, $smWidth, $smHeight, $origWidth, $origHeight);

        $smallPath = storage_path('app/public/images/sm/' . $filename);
        match($extension) {
            'png' => imagepng($smImage, $smallPath, 8),
            'webp' => imagewebp($smImage, $smallPath, 80),
            default => imagejpeg($smImage, $smallPath, 80),
        };
        imagedestroy($smImage);
        imagedestroy($source);

        // 4. Bazaga yozish
        FileModel::create([
            'link' => $filename,
            'table_name' => $tableName,
            'table_id' => $recordId,
            'type' => $type,
            'status' => 1,
            'sort' => 1,
        ]);

        return 'images/sm/' . $filename;
    }

}
