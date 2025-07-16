<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\TodoCrudController;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

// Route di test per CORS
Route::get('/test', function () {
    return response()->json([
        'message' => 'CORS is working perfectly!',
        'timestamp' => now(),
        'status' => 'success'
    ]);
});

// Route chiamate api
Route::prefix('v1')->group(function () {
    Route::apiResource('todos', TodoCrudController::class);
});
