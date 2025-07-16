<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TodoController;

// serve file html
Route::get('/', [TodoController::class, 'index']);

// serve file della cartella assets
Route::get('/assets/{path}', [TodoController::class, 'assets'] )->where('path', '.*');



// catch-all per gestione routing interno a react
Route::get('/{any?}', [TodoController::class, 'index'])->where('any', '.*');
