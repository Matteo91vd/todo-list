<?php

namespace App\Http\Controllers;


class TodoController extends Controller
{
    public function index()
    {
        $pathIndex = base_path('../dist/index.html');
        // verifica se file index.html esiste
        if (!file_exists($pathIndex)) {
            abort(404);
        }

        return response()->file($pathIndex);
    }

    public function assets($path)
    {
        $assetsPath = base_path('../dist/assets/' . $path);
        // verifica se file dentro assets sono presenti
        if (!file_exists($assetsPath) || !is_file($assetsPath)) {
            abort(404);
        }

        return response()->file($assetsPath);
    }
}

