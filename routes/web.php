<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TodoController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// Todo routes
Route::controller(TodoController::class)->group(function () {
    Route::get('/', 'index')->name('todos.index');
    Route::post('/todos', 'store')->name('todos.store');

    Route::get('/todos/{todo}/edit', 'edit')->name('todos.edit');
    Route::put('/todos/{todo}', 'update')->name('todos.update');
    Route::delete('/todos/{todo}', 'destroy')->name('todos.destroy');
    Route::patch('/todos/{todo}/toggle', 'toggle')->name('todos.toggle'); // Toggle completed state
});

require __DIR__.'/auth.php';
